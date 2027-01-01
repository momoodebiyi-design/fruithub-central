/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Trash2, Plus, ChevronsUpDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Item {
  id: string;
  sku: string;
  name: string;
  unit: string;
  category: string;
  is_active: boolean;
}

interface Ingredient {
  id?: string;
  ingredient_item_id: string;
  quantity: string;
  unit: string;
  waste_pct: string;
  notes: string;
  sort_order: number;
}

interface RecipeRef {
  id: string;
  product?: { name: string; sku: string } | null;
  version: number;
  status: string;
  notes?: string | null;
}

const COMMON_UNITS = [
  "g",
  "kg",
  "mg",
  "oz",
  "lb",
  "ml",
  "l",
  "cl",
  "pcs",
  "unit",
  "pack",
  "box",
  "bottle",
  "carton",
  "tsp",
  "tbsp",
  "cup",
];

export function IngredientsDialog({
  recipe,
  canEdit,
  onClose,
  onSaved,
}: {
  recipe: RecipeRef;
  canEdit: boolean;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [rows, setRows] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [changeReason, setChangeReason] = useState("");
  const [setupNotes, setSetupNotes] = useState(recipe.notes ?? "");
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    (async () => {
      const [itemsRes, ingRes] = await Promise.all([
        supabase
          .from("inventory_items")
          .select("id, sku, name, unit, category, is_active")
          .in("category", ["packaging", "consumable"] as any)
          .order("name"),
        supabase
          .from("recipe_ingredients")
          .select("id, ingredient_item_id, quantity, unit, waste_pct, notes, sort_order")
          .eq("recipe_id", recipe.id)
          .order("sort_order"),
      ]);
      if (itemsRes.error || ingRes.error) {
        setLoadFailed(true);
        setLoading(false);
        return;
      }
      setItems((itemsRes.data ?? []) as unknown as Item[]);
      setRows(
        (ingRes.data ?? []).map((r: any) => ({
          id: r.id,
          ingredient_item_id: r.ingredient_item_id,
          quantity: r.quantity != null ? String(r.quantity) : "",
          unit: r.unit ?? "",
          waste_pct: r.waste_pct != null ? String(r.waste_pct) : "",
          notes: r.notes ?? "",
          sort_order: r.sort_order,
        })),
      );
      setLoading(false);
    })();
  }, [recipe.id]);

  const unitOptions = useMemo(() => {
    const set = new Set<string>(COMMON_UNITS);
    items.forEach((i) => i.unit && set.add(i.unit));
    rows.forEach((r) => r.unit && set.add(r.unit));
    return Array.from(set).sort();
  }, [items, rows]);

  function addRow() {
    setRows([
      ...rows,
      {
        ingredient_item_id: "",
        quantity: "",
        unit: "",
        waste_pct: "",
        notes: "",
        sort_order: rows.length,
      },
    ]);
  }

  function updateRow(idx: number, patch: Partial<Ingredient>) {
    setRows(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  }

  function removeRow(idx: number) {
    setRows(rows.filter((_, i) => i !== idx));
  }

  async function save() {
    if (!canEdit || loading || loadFailed || saving) return;
    const valid = rows.filter((r) => r.ingredient_item_id);
    if (valid.length !== rows.length) return toast.error("Select an item or remove the empty row");
    if (valid.length === 0) return toast.error("Add at least one packaging or consumable item");
    if (valid.some((r) => !items.find((item) => item.id === r.ingredient_item_id)?.is_active))
      return toast.error("Replace inactive packaging items before saving");
    if (
      valid.some((r) => !Number.isFinite(Number(r.quantity)) || Number(r.quantity) <= 0 || !r.unit)
    )
      return toast.error("Each packaging item needs a positive quantity and unit");
    if (new Set(valid.map((r) => r.ingredient_item_id)).size !== valid.length)
      return toast.error("Each packaging item can appear only once");
    if (recipe.status === "approved" && changeReason.trim().length < 5)
      return toast.error("Explain why the approved setup is being revised");
    setSaving(true);
    if (recipe.status === "approved") {
      const { error } = await supabase.rpc("revise_approved_packaging_setup", {
        _recipe_id: recipe.id,
        _lines: valid.map((r) => ({
          item_id: r.ingredient_item_id,
          quantity: Number(r.quantity),
          unit: r.unit,
          notes: r.notes || null,
        })),
        _change_reason: changeReason.trim(),
        _notes: setupNotes.trim(),
      });
      setSaving(false);
      if (error) return toast.error(error.message);
      toast.success("New approved packaging version saved; previous version retained in history");
      onSaved();
      onClose();
      return;
    }
    const { error: delErr } = await supabase
      .from("recipe_ingredients")
      .delete()
      .eq("recipe_id", recipe.id);
    if (delErr) {
      setSaving(false);
      return toast.error(delErr.message);
    }
    const payload = valid.map((r, i) => ({
      recipe_id: recipe.id,
      ingredient_item_id: r.ingredient_item_id,
      quantity: r.quantity ? Number(r.quantity) : null,
      unit: r.unit || null,
      waste_pct: 0,
      notes: r.notes || null,
      sort_order: i,
    }));
    const { error } = await supabase.from("recipe_ingredients").insert(payload);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Packaging setup saved");
    onSaved();
    onClose();
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Packaging items — {recipe.product?.name ?? "Product"}
            <span className="text-muted-foreground font-normal ml-2 font-mono text-sm">
              v{recipe.version}
            </span>
          </DialogTitle>
        </DialogHeader>

        {!canEdit && (
          <div className="rounded-md border bg-muted/40 p-3 text-xs text-muted-foreground">
            {recipe.status === "approved"
              ? "Only Management or Super Admin can revise an approved setup."
              : "You don't have permission to edit this setup."}
          </div>
        )}
        {canEdit && recipe.status === "approved" && (
          <div className="space-y-2 rounded-md border bg-muted/40 p-3 text-sm">
            <p>
              Saving creates a new approved version. The current version stays in the audit and
              production history.
            </p>
            <Label htmlFor="packaging-notes">Setup notes</Label>
            <Input
              id="packaging-notes"
              value={setupNotes}
              onChange={(event) => setSetupNotes(event.target.value)}
            />
            <Label htmlFor="packaging-change-reason">Reason for change</Label>
            <Input
              id="packaging-change-reason"
              value={changeReason}
              onChange={(event) => setChangeReason(event.target.value)}
              placeholder="What changed and why?"
              maxLength={500}
            />
          </div>
        )}

        {loadFailed ? (
          <p role="alert">
            Could not load all packaging items. Close and reopen the setup to retry.
          </p>
        ) : loading ? (
          <div className="p-8 text-center text-muted-foreground text-sm">Loading…</div>
        ) : (
          <div className="space-y-2">
            <div className="grid grid-cols-[1fr_130px_120px_1fr_auto] gap-2 text-xs uppercase tracking-wider text-muted-foreground font-medium px-1">
              <div>Packaging / consumable</div>
              <div>Per finished unit</div>
              <div>Unit</div>
              <div>Notes</div>
              <div />
            </div>
            {rows.length === 0 && (
              <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
                No packaging items yet.
              </div>
            )}
            {rows.map((r, i) => {
              const it = items.find((x) => x.id === r.ingredient_item_id);
              return (
                <div
                  key={i}
                  className="grid grid-cols-[1fr_130px_120px_1fr_auto] gap-2 items-center"
                >
                  <Popover open={openIdx === i} onOpenChange={(o) => setOpenIdx(o ? i : null)}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        disabled={!canEdit}
                        className="w-full justify-between font-normal"
                      >
                        <span className="truncate">
                          {it ? (
                            <>
                              {it.name}
                              {!it.is_active && (
                                <span className="text-destructive text-xs ml-1">
                                  (inactive — replace)
                                </span>
                              )}
                              <span className="text-muted-foreground text-xs ml-2 font-mono">
                                {it.sku}
                              </span>
                            </>
                          ) : (
                            <span className="text-muted-foreground">Pick packaging…</span>
                          )}
                        </span>
                        <ChevronsUpDown className="size-3.5 opacity-50 shrink-0 ml-2" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="p-0 w-[380px]" align="start">
                      <Command
                        filter={(value, search) =>
                          value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0
                        }
                      >
                        <CommandInput placeholder="Search packaging…" />
                        <CommandList>
                          <CommandEmpty>No packaging item found.</CommandEmpty>
                          <CommandGroup>
                            {items
                              .filter((item) => item.is_active)
                              .map((x) => (
                                <CommandItem
                                  key={x.id}
                                  value={`${x.name} ${x.sku}`}
                                  onSelect={() => {
                                    updateRow(i, {
                                      ingredient_item_id: x.id,
                                      unit: x.unit || "",
                                    });
                                    setOpenIdx(null);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "size-3.5 mr-2",
                                      r.ingredient_item_id === x.id ? "opacity-100" : "opacity-0",
                                    )}
                                  />
                                  <span className="flex-1 truncate">{x.name}</span>
                                  <span className="text-muted-foreground text-xs ml-2 font-mono">
                                    {x.sku}
                                  </span>
                                </CommandItem>
                              ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>

                  <Input
                    type="number"
                    step="0.0001"
                    min="0"
                    value={r.quantity}
                    onChange={(e) => updateRow(i, { quantity: e.target.value })}
                    className="font-mono"
                    placeholder="Required"
                    disabled={!canEdit}
                  />

                  <Select
                    value={r.unit || undefined}
                    onValueChange={(v) => {
                      if (v === "__custom__") return;
                      updateRow(i, { unit: v });
                    }}
                    disabled={!canEdit}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={it?.unit ?? "unit"} />
                    </SelectTrigger>
                    <SelectContent>
                      {unitOptions.map((u) => (
                        <SelectItem key={u} value={u}>
                          {u}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Input
                    value={r.notes}
                    onChange={(e) => updateRow(i, { notes: e.target.value })}
                    placeholder="Optional"
                    disabled={!canEdit}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeRow(i)}
                    disabled={!canEdit}
                  >
                    <Trash2 className="size-4 text-muted-foreground" />
                  </Button>
                </div>
              );
            })}

            {canEdit && (
              <Button variant="ghost" size="sm" onClick={addRow} className="mt-2">
                <Plus className="size-3.5 mr-1" /> Add packaging item
              </Button>
            )}
          </div>
        )}

        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          {canEdit && (
            <Button
              onClick={save}
              disabled={saving || loading || loadFailed}
              className="bg-brand-orange text-white hover:bg-brand-orange/90"
            >
              {saving
                ? "Saving…"
                : recipe.status === "approved"
                  ? "Save new approved version"
                  : "Save packaging setup"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
