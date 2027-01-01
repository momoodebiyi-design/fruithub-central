-- Senior Management and Super Admin own Packaging Setup changes. An approved
-- setup is immutable: revising it creates a new approved version, while old
-- production batches retain their original packaging_setup_id and line data.

DROP POLICY IF EXISTS recipes_write ON public.recipes;
CREATE POLICY recipes_write ON public.recipes FOR ALL TO authenticated
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin','management']::public.app_role[]))
  WITH CHECK (public.has_any_role(auth.uid(), ARRAY['super_admin','management']::public.app_role[]));

DROP POLICY IF EXISTS ri_write ON public.recipe_ingredients;
CREATE POLICY ri_write ON public.recipe_ingredients FOR ALL TO authenticated
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin','management']::public.app_role[]))
  WITH CHECK (public.has_any_role(auth.uid(), ARRAY['super_admin','management']::public.app_role[]));

-- Never delete a setup referenced by historical production. Editing an
-- approved or retired header in place would rewrite the meaning of old batches.
REVOKE DELETE ON public.recipes FROM authenticated;

CREATE OR REPLACE FUNCTION public.guard_packaging_setup_header()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
  IF TG_OP='DELETE' THEN
    RAISE EXCEPTION 'Packaging setups cannot be deleted; retire them instead';
  END IF;
  IF OLD.status='retired' THEN
    RAISE EXCEPTION 'A retired packaging setup cannot be edited';
  END IF;
  IF OLD.status='approved' AND NOT (
    NEW.status='retired'
    AND (to_jsonb(NEW)-'status'-'updated_at')=(to_jsonb(OLD)-'status'-'updated_at')
  ) THEN
    RAISE EXCEPTION 'Approved packaging setups cannot be changed in place; create a new version';
  END IF;
  RETURN NEW;
END; $$;

DROP TRIGGER IF EXISTS recipes_guard_packaging_setup ON public.recipes;
CREATE TRIGGER recipes_guard_packaging_setup
BEFORE UPDATE OR DELETE ON public.recipes
FOR EACH ROW EXECUTE FUNCTION public.guard_packaging_setup_header();

CREATE OR REPLACE FUNCTION public.guard_packaging_setup_lines()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_status public.recipe_status;
BEGIN
  IF TG_OP IN ('UPDATE','DELETE') THEN
    SELECT status INTO v_status FROM public.recipes WHERE id=OLD.recipe_id FOR UPDATE;
    IF v_status IN ('approved','retired') THEN
      RAISE EXCEPTION 'Approved packaging items cannot be changed in place; create a new version';
    END IF;
  END IF;
  IF TG_OP IN ('INSERT','UPDATE') THEN
    SELECT status INTO v_status FROM public.recipes WHERE id=NEW.recipe_id FOR UPDATE;
    IF v_status IN ('approved','retired') THEN
      RAISE EXCEPTION 'Approved packaging items cannot be changed in place; create a new version';
    END IF;
  END IF;
  RETURN CASE WHEN TG_OP='DELETE' THEN OLD ELSE NEW END;
END; $$;

DROP TRIGGER IF EXISTS recipe_ingredients_guard_packaging_setup ON public.recipe_ingredients;
CREATE TRIGGER recipe_ingredients_guard_packaging_setup
BEFORE INSERT OR UPDATE OR DELETE ON public.recipe_ingredients
FOR EACH ROW EXECUTE FUNCTION public.guard_packaging_setup_lines();

CREATE OR REPLACE FUNCTION public.audit_packaging_setup_change()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
  INSERT INTO public.audit_log(user_id,action,entity,entity_id,previous_value,new_value)
  VALUES(auth.uid(),'packaging_setup.'||lower(TG_OP),TG_TABLE_NAME,
    CASE WHEN TG_OP='DELETE' THEN OLD.id::text ELSE NEW.id::text END,
    CASE WHEN TG_OP='INSERT' THEN NULL ELSE to_jsonb(OLD) END,
    CASE WHEN TG_OP='DELETE' THEN NULL ELSE to_jsonb(NEW) END);
  RETURN CASE WHEN TG_OP='DELETE' THEN OLD ELSE NEW END;
END; $$;

DROP TRIGGER IF EXISTS recipes_audit_packaging_setup ON public.recipes;
CREATE TRIGGER recipes_audit_packaging_setup
AFTER INSERT OR UPDATE OR DELETE ON public.recipes
FOR EACH ROW EXECUTE FUNCTION public.audit_packaging_setup_change();

DROP TRIGGER IF EXISTS recipe_ingredients_audit_packaging_setup ON public.recipe_ingredients;
CREATE TRIGGER recipe_ingredients_audit_packaging_setup
AFTER INSERT OR UPDATE OR DELETE ON public.recipe_ingredients
FOR EACH ROW EXECUTE FUNCTION public.audit_packaging_setup_change();

-- The original approval function runs as its owner, bypassing row policies.
CREATE OR REPLACE FUNCTION public.approve_recipe(_recipe_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_recipe public.recipes%ROWTYPE;
BEGIN
  IF NOT public.has_any_role(auth.uid(),ARRAY['super_admin','management']::public.app_role[]) THEN
    RAISE EXCEPTION 'Only Management or Super Admin can approve a packaging setup';
  END IF;
  SELECT * INTO v_recipe FROM public.recipes WHERE id=_recipe_id FOR UPDATE;
  IF NOT FOUND OR v_recipe.status <> 'pending_approval' THEN
    RAISE EXCEPTION 'Only a submitted setup can be approved';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended('packaging:'||v_recipe.product_item_id::text,0));
  IF EXISTS (SELECT FROM public.recipes WHERE product_item_id=v_recipe.product_item_id
             AND status='approved') THEN
    RAISE EXCEPTION 'This product already has an approved setup. Use Revise packaging on that version.';
  END IF;
  IF NOT EXISTS (SELECT FROM public.recipe_ingredients WHERE recipe_id=_recipe_id)
    OR EXISTS (SELECT FROM public.recipe_ingredients l
      JOIN public.inventory_items i ON i.id=l.ingredient_item_id
      WHERE l.recipe_id=_recipe_id AND (l.quantity IS NULL OR l.quantity<=0
        OR l.quantity >= 'Infinity'::numeric OR coalesce(btrim(l.unit),'')=''
        OR i.is_active IS NOT TRUE OR i.category NOT IN ('packaging','consumable')))
    OR EXISTS (SELECT FROM public.recipe_ingredients WHERE recipe_id=_recipe_id
      GROUP BY ingredient_item_id HAVING count(*)>1) THEN
    RAISE EXCEPTION 'Check for missing, duplicate or inactive packaging items and invalid quantities or units';
  END IF;
  UPDATE public.recipes SET status='approved', approved_by=auth.uid(),approved_at=now()
    WHERE id=_recipe_id;
  INSERT INTO public.audit_log(user_id,action,entity,entity_id,new_value)
    VALUES(auth.uid(),'recipe.approved','recipes',_recipe_id::text,jsonb_build_object('recipe_id',_recipe_id));
END; $$;
REVOKE EXECUTE ON FUNCTION public.approve_recipe(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.approve_recipe(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.revise_approved_packaging_setup(
  _recipe_id uuid, _lines jsonb, _change_reason text, _notes text
) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE
  v_source public.recipes%ROWTYPE;
  v_new_id uuid;
  v_version integer;
  v_line jsonb;
  v_item_id uuid;
  v_quantity numeric;
  v_unit text;
  v_seen uuid[] := ARRAY[]::uuid[];
  v_before jsonb;
  v_after jsonb;
BEGIN
  IF NOT public.has_any_role(auth.uid(),ARRAY['super_admin','management']::public.app_role[]) THEN
    RAISE EXCEPTION 'Only Management or Super Admin can revise an approved packaging setup';
  END IF;
  IF length(btrim(coalesce(_change_reason,'')))<5 THEN
    RAISE EXCEPTION 'A reason of at least five characters is required';
  END IF;
  IF jsonb_typeof(_lines) IS DISTINCT FROM 'array' OR jsonb_array_length(_lines)=0 THEN
    RAISE EXCEPTION 'Add at least one packaging or consumable item';
  END IF;

  SELECT * INTO v_source FROM public.recipes WHERE id=_recipe_id FOR UPDATE;
  IF NOT FOUND OR v_source.status<>'approved' THEN
    RAISE EXCEPTION 'Only an approved packaging setup can be revised';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended('packaging:'||v_source.product_item_id::text,0));
  SELECT coalesce(max(version),0)+1 INTO v_version
    FROM public.recipes WHERE product_item_id=v_source.product_item_id;
  SELECT coalesce(jsonb_agg(to_jsonb(line) ORDER BY line.sort_order),'[]'::jsonb)
    INTO v_before FROM public.recipe_ingredients line WHERE line.recipe_id=_recipe_id;

  INSERT INTO public.recipes(product_item_id,version,yield_quantity,yield_unit,waste_pct,
    status,notes,created_by)
  VALUES(v_source.product_item_id,v_version,v_source.yield_quantity,v_source.yield_unit,
    v_source.waste_pct,'draft',nullif(btrim(_notes),''),auth.uid())
  RETURNING id INTO v_new_id;

  FOR v_line IN SELECT value FROM jsonb_array_elements(_lines) LOOP
    v_item_id:=NULLIF(v_line->>'item_id','')::uuid;
    v_quantity:=NULLIF(v_line->>'quantity','')::numeric;
    v_unit:=btrim(coalesce(v_line->>'unit',''));
    IF v_item_id IS NULL OR v_quantity IS NULL OR v_quantity<=0 OR v_quantity >= 'Infinity'::numeric OR v_unit='' THEN
      RAISE EXCEPTION 'Each packaging item needs a positive quantity and unit';
    END IF;
    IF v_item_id=ANY(v_seen) THEN
      RAISE EXCEPTION 'Each packaging item may appear only once';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.inventory_items
                   WHERE id=v_item_id AND is_active AND category IN ('packaging','consumable')) THEN
      RAISE EXCEPTION 'Only active packaging and consumable items are allowed';
    END IF;
    v_seen:=array_append(v_seen,v_item_id);
    INSERT INTO public.recipe_ingredients(recipe_id,ingredient_item_id,quantity,unit,waste_pct,
      notes,sort_order)
    VALUES(v_new_id,v_item_id,v_quantity,v_unit,0,NULLIF(btrim(v_line->>'notes'),''),
      array_length(v_seen,1)-1);
  END LOOP;

  UPDATE public.recipes SET status='retired' WHERE id=_recipe_id;
  UPDATE public.recipes SET status='approved',approved_by=auth.uid(),approved_at=now()
    WHERE id=v_new_id;
  SELECT coalesce(jsonb_agg(to_jsonb(line) ORDER BY line.sort_order),'[]'::jsonb)
    INTO v_after FROM public.recipe_ingredients line WHERE line.recipe_id=v_new_id;
  INSERT INTO public.audit_log(user_id,action,entity,entity_id,previous_value,new_value)
  VALUES(auth.uid(),'packaging_setup.revised','recipes',v_new_id::text,
    jsonb_build_object('recipe_id',_recipe_id,'version',v_source.version,'lines',v_before,'notes',v_source.notes),
    jsonb_build_object('recipe_id',v_new_id,'version',v_version,'lines',v_after,'notes',_notes,
      'reason',btrim(_change_reason)));
  RETURN v_new_id;
END; $$;

REVOKE ALL ON FUNCTION public.revise_approved_packaging_setup(uuid,jsonb,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.revise_approved_packaging_setup(uuid,jsonb,text,text) TO authenticated;
