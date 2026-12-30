"use client";

import React, { useRef, useState } from "react";
import { Grid, ImagePlus, Loader2, Trash2, UploadCloud, X } from "lucide-react";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import type { GalleryItemRecord } from "./types";

interface ImageUploadFieldProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}

export function ImageUploadField({
  label = "Image",
  value,
  onChange,
  placeholder = "/gallary/tarri poha.webp or upload from device",
}: ImageUploadFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [gallery, setGallery] = useState<GalleryItemRecord[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);

  const openPicker = async () => {
    setPickerOpen(true);
    if (gallery.length > 0) return;
    setLoadingGallery(true);
    try {
      const data = await apiFetch<{ items: GalleryItemRecord[] }>("/api/gallery?all=true");
      setGallery(data.items);
    } catch {
      // ignore
    } finally {
      setLoadingGallery(false);
    }
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file (PNG, JPG, WEBP, GIF).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB.");
      return;
    }

    setError("");
    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Failed to read file."));
        reader.readAsDataURL(file);
      });

      const res = await apiFetch<{ url: string }>("/api/upload", {
        method: "POST",
        body: JSON.stringify({ filename: file.name, dataUrl }),
      });
      onChange(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const previewSrc = resolveImageUrl(value);

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#FCEE58]">{label}</label>

      <div className="flex items-start gap-3">
        <div className="w-20 h-20 rounded-xl border border-[#858585]/40 bg-[#242424] flex items-center justify-center overflow-hidden shrink-0">
          {previewSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewSrc}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <ImagePlus className="w-6 h-6 text-[#858585]" />
          )}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <UploadCloud className="w-3.5 h-3.5" />
              )}
              {uploading ? "Uploading..." : "Upload File"}
            </button>

            <button
              type="button"
              onClick={openPicker}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#262626] text-[#f2f2f2] border border-[#858585]/40 hover:border-[#FCEE58] hover:text-[#FCEE58] transition cursor-pointer"
            >
              <Grid className="w-3.5 h-3.5" /> Choose Gallery
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium text-red-300 bg-red-950/60 border border-red-500/30 hover:bg-red-950 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove
              </button>
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-[#242424] border border-[#858585]/40 rounded-lg px-3 py-1.5 text-xs text-[#f2f2f2] placeholder-[#858585] focus:outline-none focus:border-[#FCEE58]"
          />

          {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
      </div>

      {pickerOpen && (
        <div className="fixed inset-0 z-[60] bg-[#171717]/80 flex items-center justify-center p-4">
          <div className="bg-[#171717] border-2 border-[#FCEE58] rounded-2xl max-w-2xl w-full p-5 max-h-[80vh] flex flex-col gap-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-base text-[#FCEE58] normal-case font-sans">
                Select Existing Website Photo
              </h4>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="text-[#858585] hover:text-[#FCEE58] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {loadingGallery ? (
              <div className="py-12 flex justify-center text-[#FCEE58]">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 overflow-y-auto pr-1">
                {gallery.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      onChange(g.image_url);
                      setPickerOpen(false);
                    }}
                    className="group text-left rounded-xl border border-[#858585]/35 hover:border-[#FCEE58] overflow-hidden cursor-pointer bg-[#242424]"
                  >
                    <div className="aspect-square bg-[#171717] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resolveImageUrl(g.image_url)}
                        alt={g.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition"
                      />
                    </div>
                    <div className="p-1.5 text-[11px] font-semibold text-[#f2f2f2] truncate">
                      {g.title}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
