"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit3, Image as ImageIcon, Loader2, Plus, Search, Trash2, X } from "lucide-react";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import { ImageUploadField } from "./ImageUploadField";
import type { MenuItemRecord } from "./types";

const CATEGORIES = [
  { key: "poha", title: "Special Poha's (9 Types of Poha)" },
  { key: "beverages", title: "Beverages" },
  { key: "seasonals", title: "Seasonals" },
  { key: "spring-roll", title: "Spring Roll" },
  { key: "snacks", title: "Snacks" },
  { key: "paratha", title: "Paratha" },
  { key: "pav", title: "Pav Specials" },
  { key: "maggie", title: "Maggie" },
  { key: "fries", title: "French Fries" },
  { key: "upvas", title: "Upvas Specials" },
  { key: "shakes", title: "Special Shakes (With Ice Cream)" },
  { key: "cold-coffee", title: "Cold Coffee" },
  { key: "sweet", title: "Sweet Delight" },
];

export function MenuTab({ onChanged }: { onChanged: () => void }) {
  const [items, setItems] = useState<MenuItemRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<MenuItemRecord | null>(null);
  const [categoryKey, setCategoryKey] = useState("poha");
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [variantsText, setVariantsText] = useState("Regular: ₹50");
  const [sortOrder, setSortOrder] = useState(0);
  const [isAvailable, setIsAvailable] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await apiFetch<{ items: MenuItemRecord[] }>("/api/menu?all=true");
      setItems(data.items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setCategoryKey("poha");
    setName("");
    setImageUrl("");
    setVariantsText("Regular: ₹50");
    setSortOrder(items.length + 1);
    setIsAvailable(true);
    setModalOpen(true);
  };

  const openEdit = (item: MenuItemRecord) => {
    setEditing(item);
    setCategoryKey(item.category_key);
    setName(item.name);
    setImageUrl(item.image_url || "");
    setVariantsText(
      item.variants.map((v) => (v.label ? `${v.label}: ${v.price}` : v.price)).join(", ")
    );
    setSortOrder(item.sort_order);
    setIsAvailable(item.is_available);
    setModalOpen(true);
  };

  const parseVariants = (text: string) =>
    text
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const idx = part.indexOf(":");
        if (idx > -1) {
          return { label: part.slice(0, idx).trim(), price: part.slice(idx + 1).trim() };
        }
        return { price: part };
      });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const cat = CATEGORIES.find((c) => c.key === categoryKey) || { key: categoryKey, title: categoryKey };
    const payload = {
      category_key: cat.key,
      category_title: cat.title,
      name,
      image_url: imageUrl.trim() || null,
      variants: parseVariants(variantsText),
      sort_order: sortOrder,
      is_available: isAvailable,
    };
    try {
      if (editing) {
        await apiFetch(`/api/menu/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/api/menu", { method: "POST", body: JSON.stringify(payload) });
      }
      setModalOpen(false);
      await load();
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save item.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this menu item?")) return;
    await apiFetch(`/api/menu/${id}`, { method: "DELETE" });
    await load();
    onChanged();
  };

  const toggleAvailable = async (item: MenuItemRecord) => {
    await apiFetch(`/api/menu/${item.id}`, {
      method: "PATCH",
      body: JSON.stringify({ is_available: !item.is_available }),
    });
    setItems((prev) =>
      prev.map((m) => (m.id === item.id ? { ...m, is_available: !m.is_available } : m))
    );
  };

  const filtered = items.filter((item) => {
    const matchCat = catFilter === "all" || item.category_key === catFilter;
    const matchQuery =
      !search.trim() ||
      item.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.category_title.toLowerCase().includes(search.trim().toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-4 shadow-md">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative min-w-[200px] flex-1 max-w-xs">
            <Search className="w-4 h-4 text-[#858585] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes..."
              className="w-full bg-[#242424] border border-[#858585]/35 rounded-xl pl-9 pr-3 py-2 text-xs text-[#f2f2f2] placeholder-[#858585] focus:outline-none focus:border-[#FCEE58]"
            />
          </div>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="bg-[#242424] border border-[#858585]/35 rounded-xl px-3 py-2 text-xs font-semibold text-[#f2f2f2]"
          >
            <option value="all">All Categories ({items.length})</option>
            {CATEGORIES.map((c) => (
              <option key={c.key} value={c.key}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#FCEE58] text-[#171717] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#e5d745] transition cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" /> Add Menu Item
        </button>
      </div>

      {loading ? (
        <div className="bg-[#171717] rounded-2xl flex justify-center py-12 text-[#FCEE58] shadow-md">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : (
        <div className="bg-[#171717] border border-[#858585]/30 rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#858585]/25 bg-[#202020] text-[11px] uppercase text-[#FCEE58]">
                  <th className="py-3.5 px-4">Photo</th>
                  <th className="py-3.5 px-4">Dish Name</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Variants &amp; Price</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#858585]/20 text-[#f2f2f2]">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#242424]">
                    <td className="py-3 px-4">
                      <div className="w-12 h-12 rounded-xl border border-[#858585]/35 bg-[#242424] overflow-hidden flex items-center justify-center">
                        {item.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={resolveImageUrl(item.image_url)}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="w-4 h-4 text-[#858585]" />
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-bold">{item.name}</td>
                    <td className="py-3 px-4 text-xs text-[#b5b5b5]">{item.category_title}</td>
                    <td className="py-3 px-4 text-xs">
                      <div className="flex flex-wrap gap-1.5">
                        {item.variants.map((v, i) => (
                          <span
                            key={i}
                            className="bg-[#FCEE58] text-[#171717] font-bold px-2.5 py-0.5 rounded-lg"
                          >
                            {v.label ? `${v.label}: ${v.price}` : v.price}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleAvailable(item)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-full cursor-pointer ${
                          item.is_available
                            ? "bg-emerald-950 text-emerald-300 border border-emerald-500/40"
                            : "bg-[#262626] text-[#858585]"
                        }`}
                      >
                        {item.is_available ? "Available" : "Hidden"}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => openEdit(item)}
                        className="p-1.5 text-[#b5b5b5] hover:text-[#FCEE58] cursor-pointer"
                        title="Edit Dish"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-[#858585] hover:text-red-400 ml-1 cursor-pointer"
                        title="Delete Dish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-[#171717] border-2 border-[#FCEE58] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#FCEE58] normal-case font-sans">
                {editing ? "Edit Menu Item" : "New Menu Item"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-[#858585] hover:text-[#FCEE58] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ImageUploadField
              label="Dish Photo"
              value={imageUrl}
              onChange={setImageUrl}
              placeholder="Upload dish photo or paste /gallary/tarri poha.webp"
            />

            <div>
              <label className="block text-xs font-semibold text-[#FCEE58] mb-1">Category</label>
              <select
                value={categoryKey}
                onChange={(e) => setCategoryKey(e.target.value)}
                className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#FCEE58] mb-1">Dish Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tarri Poha"
                className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#FCEE58] mb-1">
                Variants &amp; Prices (comma-separated, e.g. `60 ml: ₹20, 100 ml: ₹35` or `₹50`)
              </label>
              <input
                required
                value={variantsText}
                onChange={(e) => setVariantsText(e.target.value)}
                className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-[#FCEE58] mb-1">Sort Order</label>
                <input
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                  className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]"
                />
              </div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#f2f2f2] pt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                />
                Available
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#262626] text-[#d4d4d4] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer"
              >
                {saving ? "Saving..." : "Save Dish"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
