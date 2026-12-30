"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { InstagramCard } from "./instagram/InstagramCard";
import { API_BASE_URL } from "@/lib/api";

const instagramPosts = [
  {
    id: 1,
    image: "/images/thumbnails/img-1.webp",
    alt: "Pohewala reel by @foodie_dyano",
    href: "https://www.instagram.com/foodie_dyano/reel/DejDxkeTrFn/",
  },
  {
    id: 2,
    image: "/images/thumbnails/img-2.webp",
    alt: "Pohewala official reel",
    href: "https://www.instagram.com/pohewalaindia_/reel/DelwB8ypr_6/",
  },
  {
    id: 3,
    image: "/images/thumbnails/img-3.webp",
    alt: "Pohewala reel by @yassshh_08",
    href: "https://www.instagram.com/yassshh_08/reel/De9Mwisq9X6/",
  },
  {
    id: 4,
    image: "/images/thumbnails/img-4.webp",
    alt: "Pohewala official reel",
    href: "https://www.instagram.com/pohewalaindia_/reel/DfE6U_OJOBF/",
  },
  {
    id: 5,
    image: "/images/thumbnails/img-5.webp",
    alt: "Pohewala Geedam outlet reel",
    href: "https://www.instagram.com/pohewalageedam/reel/DfFBpLFqXhm/",
  },
  {
    id: 6,
    image: "/images/thumbnails/img-6.webp",
    alt: "Pohewala official reel",
    href: "https://www.instagram.com/pohewalaindia_/reel/De_0XDZJh1t/",
  },
  {
    id: 7,
    image: "/images/thumbnails/img-7.webp",
    alt: "Pohewala official reel",
    href: "https://www.instagram.com/pohewalaindia_/reel/De8qrrZoZ_b/",
  },
  {
    id: 8,
    image: "/images/thumbnails/img-8.webp",
    alt: "Pohewala official reel",
    href: "https://www.instagram.com/pohewalaindia_/reel/DfJZ9YhMvJt/",
  },
];

const PER_PAGE = 4;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export const InstagramSection: React.FC = () => {
  const [page, setPage] = useState(0);
  const [posts, setPosts] = useState(instagramPosts);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/instagram`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.reels?.length) {
          setPosts(
            data.reels.map((r: Record<string, unknown>) => ({
              id: Number(r.id),
              image: String(r.image_url),
              alt: String(r.title),
              href: String(r.reel_url),
            }))
          );
        }
      })
      .catch(() => null);
  }, []);

  const totalPages = Math.ceil(posts.length / PER_PAGE);

  const visible = posts.slice(
    page * PER_PAGE,
    page * PER_PAGE + PER_PAGE
  );

  const next = () => setPage((p) => (p + 1 >= totalPages ? 0 : p + 1));
  const prev = () => setPage((p) => (p - 1 < 0 ? totalPages - 1 : p - 1));

  return (
    <section className="relative w-full bg-[#FCEE57] py-[60px] sm:py-[90px] overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-6">
        <a
          href="https://www.instagram.com/pohewalaindia_/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 mb-4 w-fit mx-auto group"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-black/60 group-hover:text-black transition-colors"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          <span className="text-black/60 text-[13px] font-bold uppercase tracking-[.2em] group-hover:text-black transition-colors">
            @pohewalaindia_
          </span>
        </a>
        <h1 className="font-serif font-bold text-[28px] sm:text-[36px] md:text-[44px] lg:text-[56px] text-black text-center mb-8 sm:mb-10 lg:mb-[50px] tracking-tight">
          Visit Our Instagram
        </h1>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center"
          >
            {visible.map((post) => (
              <motion.div key={post.id} variants={itemVariants}>
                <InstagramCard image={post.image} alt={post.alt} href={post.href} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,.08)] cursor-pointer"
            aria-label="Previous reels"
          >
            <ArrowLeft size={20} className="text-black" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === page
                    ? "bg-black w-6"
                    : "bg-black/30 hover:bg-black/60 w-2.5"
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-12 h-12 rounded-full bg-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,.15)] cursor-pointer"
            aria-label="Next reels"
          >
            <ArrowRight size={20} className="text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};
