"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CTASection } from "@/components/cta/CTASection";
import { Reveal } from "@/components/shared/Reveal";
import { X, ZoomIn } from "lucide-react";

type Category = "food" | "drink" | "dessert";

interface GalleryItem {
  title: string;
  tag: string;
  type: Category;
  image: string;
  aspect: string;
}

const foodImages = [
  "kanda poha.webp",
  "tarri poha.webp",
  "chiwda poha.webp",
  "indori poha.webp",
  "dahi poha.webp",
  "matki poha.webp",
  "misal poha.webp",
  "paneer poha.webp",
  "misal pav.webp",
  "vada pav.webp",
  "aloo paratha.webp",
  "panner paratha.webp",
  "paneer paratha.webp",
  "mix veg paratha.webp",
  "stuffed paratha platter.webp",
  "bun maska.webp",
  "veg keema pav.webp",
  "upma.webp",
  "poha nugget.webp",
  "puran poli.webp",
  "veg biryani.webp",
  "french fries.webp",
  "masala french fries.webp",
  "cheese fries.webp",
  "cheese maggie.webp",
  "sabudana khichdi.webp",
  "sabudana vada.webp",
  "veg fry momos.webp",
  "veg spring roll.webp",
];

const drinkImages = [
  "coffee with ice cream.webp",
  "thick coffee.webp",
  "chocolate cold coffee.webp",
  "green tea.webp",
  "green tea with honey leaves.webp",
  "lemon tea.webp",
  "buttermilk.webp",
  "lassi.webp",
  "oreo shake.webp",
  "strawberry shake.webp",
];

const dessertImages = [
  "bronwie.webp",
  "chocolate donut.webp",
  "walnut chocolate donut.webp",
  "chocolate pastry.webp",
];

const portraitFiles = new Set([
  "bronwie.webp",
  "chocolate pastry.webp",
  "coffee with ice cream.webp",
  "thick coffee.webp",
  "walnut chocolate donut.webp",
  "green tea.webp",
  "chocolate cold coffee.webp",
  "mix veg paratha.webp",
  "stuffed paratha platter.webp",
  "buttermilk.webp",
  "french fries.webp",
  "green tea with honey leaves.webp",
  "lassi.webp",
  "lemon tea.webp",
  "masala french fries.webp",
  "oreo shake.webp",
  "strawberry shake.webp",
]);

const formatTitle = (filename: string) => {
  const base = filename.replace(/\.[^.]+$/, "").trim();
  if (base.toLowerCase() === "bronwie") return "Chocolate Brownie";
  if (base.toLowerCase() === "panner paratha") return "Paneer Paratha";
  if (base.toLowerCase() === "paneer paratha") return "Stuffed Paneer Paratha";
  if (base.toLowerCase() === "thick coffee") return "Thick Cold Coffee";
  if (base.toLowerCase() === "chocolate cold coffee") return "Chocolate Cold Coffee";
  if (base.toLowerCase() === "chiwda poha") return "Chiwda Poha";
  if (base.toLowerCase() === "mix veg paratha") return "Mix Veg Paratha";
  if (base.toLowerCase() === "stuffed paratha platter") return "Stuffed Paratha Platter";
  if (base.toLowerCase() === "green tea") return "Green Tea";
  if (base.toLowerCase() === "green tea with honey leaves") return "Green Tea with Honey";
  if (base.toLowerCase() === "lemon tea") return "Lemon Tea";
  if (base.toLowerCase() === "buttermilk") return "Chilled Buttermilk";
  if (base.toLowerCase() === "lassi") return "Sweet Lassi";
  if (base.toLowerCase() === "oreo shake") return "Oreo Shake";
  if (base.toLowerCase() === "strawberry shake") return "Strawberry Shake";
  if (base.toLowerCase() === "bun maska") return "Bun Maska";
  if (base.toLowerCase() === "veg keema pav") return "Veg Keema Pav";
  if (base.toLowerCase() === "poha nugget") return "Crispy Poha Nuggets";
  if (base.toLowerCase() === "puran poli") return "Puran Poli";
  if (base.toLowerCase() === "upma") return "South Indian Upma";
  if (base.toLowerCase() === "veg biryani") return "Veg Biryani";
  if (base.toLowerCase() === "french fries") return "French Fries";
  if (base.toLowerCase() === "masala french fries") return "Masala French Fries";
  if (base.toLowerCase() === "cheese fries") return "Cheese French Fries";
  if (base.toLowerCase() === "veg fry momos") return "Crispy Veg Fried Momos";
  if (base.toLowerCase() === "veg spring roll") return "Crispy Veg Spring Rolls";
  return base
    .replace(/[_-]/g, " ")
    .replace(/\bpng\b/gi, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const createGalleryItems = (filenames: string[], type: Category, tag: string) =>
  filenames.map((filename, index) => {
    const isPortrait = portraitFiles.has(filename);
    const aspect = isPortrait
      ? index % 2 === 0
        ? "aspect-[3/4]"
        : "aspect-[4/5]"
      : index % 2 === 0
      ? "aspect-[4/3]"
      : "aspect-[3/2]";
    return {
      title: formatTitle(filename),
      tag,
      type,
      image: `/gallary/${filename}`,
      aspect,
    };
  });

const galleryItems: GalleryItem[] = [
  ...createGalleryItems(foodImages, "food", "Food"),
  ...createGalleryItems(drinkImages, "drink", "Beverage"),
  ...createGalleryItems(dessertImages, "dessert", "Dessert"),
];

const filters: Array<{ key: Category | "all"; label: string }> = [
  { key: "all", label: "All" },
  { key: "food", label: "Food" },
  { key: "drink", label: "Beverages" },
  { key: "dessert", label: "Desserts" },
];

export default function GalleryPage() {
  const [active, setActive] = useState<Category | "all">("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const items = active === "all" ? galleryItems : galleryItems.filter((i) => i.type === active);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="space-y-16 py-8">
      {/* Hero */}
      <Reveal className="text-center space-y-4 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#FCEE57] tracking-tight font-serif">
          Pohewala Gallery
        </h1>
        <p className="text-white text-sm sm:text-base leading-relaxed font-medium">
          A glimpse into our food, outlets, culture, and growing movement across India.
        </p>
      </Reveal>

      {/* Category Filter */}
      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-3">
          {filters.map((f) => {
            const count =
              f.key === "all"
                ? galleryItems.length
                : galleryItems.filter((i) => i.type === f.key).length;
            const isActive = active === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                aria-pressed={isActive}
                className={`cursor-pointer px-5 py-2 rounded-full text-sm font-bold border transition-all duration-200 ${
                  isActive
                    ? "bg-[#FCEE57] border-[#FCEE57] text-black shadow-lg scale-105"
                    : "bg-white/5 border-[#666666] text-white hover:bg-white/10 hover:border-[#FCEE57]/60"
                }`}
              >
                {f.label}
                <span
                  className={`ml-1.5 text-xs font-semibold ${
                    isActive ? "text-[#666666]" : "text-[#BCBCBC]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Masonry Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {items.map((item, index) => {
            const isAboveFold = index < 6;
            return (
              <motion.button
                key={item.image}
                layout
                initial={isAboveFold ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelected(item)}
                aria-label={`Open ${item.title}`}
                className="group relative block w-full mb-5 break-inside-avoid rounded-2xl overflow-hidden cursor-pointer text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FCEE57]/60"
              >
                <div className={`${item.aspect} relative overflow-hidden bg-black`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={isAboveFold}
                    loading={isAboveFold ? undefined : "lazy"}
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Zoom hint */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-xl scale-75 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5 text-black" />
                    </div>
                  </div>

                  {/* Tag badge */}
                  <span className="absolute top-3 left-3 bg-[#FCEE57] text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>

                  {/* Title */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-sm font-bold text-white leading-snug">{item.title}</h3>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close gallery"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.figure
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`relative w-full ${selected.aspect} max-h-[75vh] overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-black`}
              >
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="100vw"
                  className="object-contain bg-black"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center gap-3 justify-center">
                <span className="bg-[#FCEE57] text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {selected.tag}
                </span>
                <h3 className="text-white font-bold text-lg font-serif">{selected.title}</h3>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>

      <CTASection />
    </div>
  );
}
