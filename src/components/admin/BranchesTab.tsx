"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit3, Loader2, Plus, Trash2, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { BranchRecord } from "./types";

const STATES = [
  { id: "mh", label: "Maharashtra" },
  { id: "cg", label: "Chhattisgarh" },
  { id: "mp", label: "Madhya Pradesh" },
  { id: "ka", label: "Karnataka" },
  { id: "gj", label: "Gujarat" },
];

export function BranchesTab({ onChanged }: { onChanged: () => void }) {
  const [branches, setBranches] = useState<BranchRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BranchRecord | null>(null);
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [stateId, setStateId] = useState("mh");
  const [mapUrl, setMapUrl] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await apiFetch<{ branches: BranchRecord[] }>("/api/branches?all=true");
      setBranches(data.branches);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setArea("");
    setCity("");
    setStateId("mh");
    setMapUrl("");
    setLat("");
    setLng("");
    setIsActive(true);
    setModalOpen(true);
  };

  const openEdit = (b: BranchRecord) => {
    setEditing(b);
    setName(b.name);
    setArea(b.area);
    setCity(b.city);
    setStateId(b.state_id);
    setMapUrl(b.map_url || "");
    setLat(b.lat !== null ? String(b.lat) : "");
    setLng(b.lng !== null ? String(b.lng) : "");
    setIsActive(b.is_active);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const st = STATES.find((s) => s.id === stateId) || { id: stateId, label: stateId.toUpperCase() };
    const payload = {
      name,
      area,
      city,
      state_id: st.id,
      state_label: st.label,
      map_url: mapUrl || null,
      lat: lat ? Number(lat) : null,
      lng: lng ? Number(lng) : null,
      is_active: isActive,
    };
    try {
      if (editing) {
        await apiFetch(`/api/branches/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/api/branches", { method: "POST", body: JSON.stringify(payload) });
      }
      setModalOpen(false);
      await load();
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save branch.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this branch?")) return;
    await apiFetch(`/api/branches/${id}`, { method: "DELETE" });
    await load();
    onChanged();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-4 shadow-md">
        <div>
          <h2 className="text-base font-bold text-[#FCEE58] normal-case font-sans">Store Outlets</h2>
          <p className="text-xs text-[#b5b5b5]">Manage Pohewala branches, maps, and GPS coordinates.</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#FCEE58] text-[#171717] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#e5d745] transition cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" /> Add Branch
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
                  <th className="py-3.5 px-4">Branch Name</th>
                  <th className="py-3.5 px-4">Area / City</th>
                  <th className="py-3.5 px-4">State</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#858585]/20 text-[#f2f2f2]">
                {branches.map((b) => (
                  <tr key={b.id} className="hover:bg-[#242424]">
                    <td className="py-3.5 px-4 font-bold">{b.name}</td>
                    <td className="py-3.5 px-4 text-xs text-[#b5b5b5]">{b.area} ({b.city})</td>
                    <td className="py-3.5 px-4 text-xs text-[#b5b5b5]">{b.state_label}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          b.is_active
                            ? "bg-emerald-950 text-emerald-300 border border-emerald-500/40"
                            : "bg-[#262626] text-[#858585]"
                        }`}
                      >
                        {b.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button onClick={() => openEdit(b)} className="p-1.5 text-[#b5b5b5] hover:text-[#FCEE58] cursor-pointer">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(b.id)} className="p-1.5 text-[#858585] hover:text-red-400 ml-1 cursor-pointer">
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
          <form onSubmit={handleSave} className="bg-[#171717] border-2 border-[#FCEE58] rounded-2xl max-w-md w-full p-6 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#FCEE58] normal-case font-sans">
                {editing ? "Edit Branch" : "New Branch"}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#858585] hover:text-[#FCEE58] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Branch Name (e.g. Pohewala - Sitabuldi)" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <input required value={area} onChange={(e) => setArea(e.target.value)} placeholder="Area (e.g. Sitabuldi, Nagpur)" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <div className="grid grid-cols-2 gap-3">
              <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
              <select value={stateId} onChange={(e) => setStateId(e.target.value)} className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]">
                {STATES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
            <input value={mapUrl} onChange={(e) => setMapUrl(e.target.value)} placeholder="Google Maps URL (optional)" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <div className="grid grid-cols-2 gap-3">
              <input value={lat} onChange={(e) => setLat(e.target.value)} placeholder="Latitude (optional)" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
              <input value={lng} onChange={(e) => setLng(e.target.value)} placeholder="Longitude (optional)" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            </div>
            <label className="flex items-center gap-2 text-sm font-medium text-[#f2f2f2] cursor-pointer">
              <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
              Active Outlet
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#262626] text-[#d4d4d4] cursor-pointer">Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer">
                {saving ? "Saving..." : "Save Branch"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
