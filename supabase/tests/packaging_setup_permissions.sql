-- Structural regression checks for senior-only, versioned Packaging Setup edits.
\set ON_ERROR_STOP on

DO $$
DECLARE v_policy text; v_function text;
BEGIN
  SELECT qual INTO v_policy FROM pg_policies
    WHERE schemaname='public' AND tablename='recipes' AND policyname='recipes_write';
  IF v_policy IS NULL OR v_policy !~ 'super_admin' OR v_policy !~ 'management'
     OR position('''operations_manager''::app_role' in v_policy)>0
     OR position('''production''::app_role' in v_policy)>0
     OR position('''admin''::app_role' in v_policy)>0 THEN
    RAISE EXCEPTION 'recipes_write must allow only Management and Super Admin';
  END IF;
  SELECT qual INTO v_policy FROM pg_policies
    WHERE schemaname='public' AND tablename='recipe_ingredients' AND policyname='ri_write';
  IF v_policy IS NULL OR v_policy !~ 'super_admin' OR v_policy !~ 'management'
     OR position('''operations_manager''::app_role' in v_policy)>0
     OR position('''production''::app_role' in v_policy)>0
     OR position('''admin''::app_role' in v_policy)>0 THEN
    RAISE EXCEPTION 'ri_write must allow only Management and Super Admin';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgrelid='public.recipes'::regclass
                 AND tgname='recipes_guard_packaging_setup' AND NOT tgisinternal)
     OR NOT EXISTS (SELECT 1 FROM pg_trigger
                    WHERE tgrelid='public.recipe_ingredients'::regclass
                    AND tgname='recipe_ingredients_guard_packaging_setup' AND NOT tgisinternal) THEN
    RAISE EXCEPTION 'Approved setup immutability triggers are missing';
  END IF;
  SELECT pg_get_functiondef('public.approve_recipe(uuid)'::regprocedure) INTO v_function;
  IF v_function ~ 'operations_manager' OR v_function !~ 'pending_approval' THEN
    RAISE EXCEPTION 'Packaging approval must be senior-only and require submission';
  END IF;
  SELECT pg_get_functiondef('public.revise_approved_packaging_setup(uuid,jsonb,text,text)'::regprocedure)
    INTO v_function;
  IF v_function !~ 'packaging_setup.revised' OR v_function !~ 'v_source.status'
     OR v_function !~ 'v_version' THEN
    RAISE EXCEPTION 'Versioned, audited revision function is missing';
  END IF;
END $$;

SELECT 'packaging_setup_permissions: PASS' AS result;
