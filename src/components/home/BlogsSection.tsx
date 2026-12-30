"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BlogCard } from "./blogs/BlogCard";
import { blogPosts } from "@/lib/blogs";
import { API_BASE_URL } from "@/lib/api";

const initialHomePosts = blogPosts.slice(0, 3).map((post, index) => ({
  ...post,
  reverseLayout: index % 2 === 1,
}));

export const BlogsSection: React.FC = () => {
  const [homePosts, setHomePosts] = useState(initialHomePosts);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/blogs`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.blogs?.length) {
          setHomePosts(
            data.blogs.slice(0, 3).map((b: Record<string, unknown>, index: number) => ({
              id: Number(b.id),
              title: String(b.title),
              author: String(b.author),
              image: String(b.image),
              date: String(b.published_date),
              views: Number(b.views ?? 0),
              comments: Number(b.comments ?? 0),
              excerpt: String(b.excerpt),
              body: Array.isArray(b.body) ? b.body.map(String) : [],
              reverseLayout: index % 2 === 1,
            }))
          );
        }
      })
      .catch(() => null);
  }, []);
  return (
    <section className="relative w-full bg-[#FCEE57] py-[90px] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <span className="inline-block w-12 h-1 bg-black/20 rounded-full mb-6" />
          <h1 className="font-serif font-bold text-[32px] sm:text-[40px] lg:text-[56px] text-black text-center tracking-tight">
            Blogs
          </h1>
          <p className="mx-auto max-w-[850px] text-center text-[15px] sm:text-[17px] lg:text-[22px] font-semibold leading-[1.5] text-black/80 mt-5">
            We are here to deliver quality you can trust. At Pohewala, our journey continues with one simple goal—to serve happiness in every bite.
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="flex justify-center mt-[70px]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px]">
            {homePosts.map((post) => (
              <motion.div
                key={post.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                }}
              >
                <Link href="/blog" className="block h-full">
                  <BlogCard {...post} />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
