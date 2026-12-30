"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const CX = 1124;
const CY = 267;
const R = 318;
// 5 small bowls evenly and generously spaced along the lower arc
const ANGLES = [140, 115, 90, 65, 40];
const SIZES = [105, 115, 125, 115, 105];

export interface PohaVariant {
  id: string;
  label: string;
  color: string;
  bgColor: string;
  image: string;
}

// 6 total varieties: 1 main bowl + 5 small bowls
const ALL_VARIANTS: PohaVariant[] = [
  {
    id: "kanda",
    label: "Kanda Poha",
    color: "#FCEE57",
    bgColor: "rgba(252,238,87,.25)",
    image: "/images/Poha-bowl/Kanda-Poha.webp",
  },
  {
    id: "tarri",
    label: "Tarri Poha",
    color: "#E85D3A",
    bgColor: "rgba(232,93,58,.25)",
    image: "/images/Poha-bowl/Tarri-Poha.webp",
  },
  {
    id: "misal",
    label: "Misal Poha",
    color: "#E53935",
    bgColor: "rgba(229,57,53,.25)",
    image: "/images/Poha-bowl/Misal-Poha.webp",
  },
  {
    id: "paneer",
    label: "Paneer Poha",
    color: "#FF9800",
    bgColor: "rgba(255,152,0,.25)",
    image: "/images/Poha-bowl/Paneer-Poha.webp",
  },
  {
    id: "dahi",
    label: "Dahi Poha",
    color: "#4CAF50",
    bgColor: "rgba(76,175,80,.25)",
    image: "/images/Poha-bowl/Dahi-Poha.webp",
  },
  {
    id: "chiwda",
    label: "Chiwda Poha",
    color: "#F59E0B",
    bgColor: "rgba(245,158,11,.25)",
    image: "/images/Poha-bowl/Chiwda-Poha.webp",
  },
];

function pos(angle: number) {
  const rad = (angle * Math.PI) / 180;
  return {
    x: CX + R * Math.cos(rad),
    y: CY + R * Math.sin(rad),
  };
}

interface MiniBowlProps {
  p: { x: number; y: number };
  size: number;
  variant: PohaVariant;
  borderWidth: number;
  delay: number;
  imgScale?: string;
  onClick: () => void;
}

const MiniBowl: React.FC<MiniBowlProps> = ({
  p,
  size,
  variant,
  borderWidth,
  delay,
  imgScale = "scale-[1.25]",
  onClick,
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, ease: "easeOut", delay }}
    className="absolute group"
    style={{
      left: p.x - size / 2,
      top: p.y - size / 2,
      width: size,
      height: size,
      cursor: "pointer",
      pointerEvents: "auto",
      zIndex: 20,
    }}
    whileHover={{ scale: 1.12 }}
    whileTap={{ scale: 0.94 }}
    onClick={onClick}
    title={`Click to view ${variant.label}`}
  >
    <div className="relative w-full h-full">
      <div
        className="absolute inset-0 rounded-full transition-all duration-300 group-hover:scale-105"
        style={{
          border: `${borderWidth}px solid ${variant.color}`,
          boxShadow: `0 8px 24px rgba(0,0,0,0.25), 0 0 16px ${variant.color}55`,
          backgroundColor: "rgba(255, 255, 255, 0.18)",
        }}
      />
      <Image
        src={variant.image}
        alt={variant.label}
        width={300}
        height={300}
        className={`object-contain w-full h-full transition-transform duration-300 group-hover:scale-[1.3] ${imgScale}`}
      />
      <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] sm:text-[11px] font-bold text-black bg-white/95 px-2.5 py-0.5 rounded-full shadow-md border border-black/10 pointer-events-none transition-transform duration-200 group-hover:scale-105">
        {variant.label}
      </span>
    </div>
  </motion.div>
);

export const HeroSection: React.FC = () => {
  // Exactly 6 varieties: 1 main bowl + 5 small bowls
  const [carouselState, setCarouselState] = useState<{
    main: PohaVariant;
    smalls: PohaVariant[];
  }>({
    main: ALL_VARIANTS[0],
    smalls: ALL_VARIANTS.slice(1),
  });

  const autoIndexRef = useRef(0);
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [desktopScale, setDesktopScale] = useState(1);
  const [mobileScale, setMobileScale] = useState(1);

  // Swaps a clicked or cycled small bowl with the main bowl
  const swapWithMain = useCallback((slotIdx: number) => {
    setCarouselState((prev) => {
      const newMain = prev.smalls[slotIdx];
      const newSmalls = [...prev.smalls];
      newSmalls[slotIdx] = prev.main;
      return { main: newMain, smalls: newSmalls };
    });
  }, []);

  const handleAutoCycle = useCallback(() => {
    const slot = autoIndexRef.current % 5;
    autoIndexRef.current = (autoIndexRef.current + 1) % 5;
    swapWithMain(slot);
  }, [swapWithMain]);

  const handleSmallClick = (i: number) => {
    autoIndexRef.current = (i + 1) % 5;
    swapWithMain(i);
  };

  useEffect(() => {
    const timer = setInterval(handleAutoCycle, 4000);
    return () => clearInterval(timer);
  }, [handleAutoCycle]);

  useEffect(() => {
    const update = () => {
      if (desktopRef.current) {
        const w = desktopRef.current.clientWidth;
        setDesktopScale(Math.min(1, Math.max(0.6, (w - 806) / 636)));
      }
      if (mobileRef.current) {
        setMobileScale(Math.min(1, mobileRef.current.clientWidth / 380));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    if (desktopRef.current) ro.observe(desktopRef.current);
    if (mobileRef.current) ro.observe(mobileRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <section className="relative w-full bg-[#FCEE57] overflow-visible">
      <div className="relative mx-auto flex flex-col xl:flex-row max-w-[1440px] min-h-[600px] xl:min-h-0 xl:h-[453px]">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 w-full xl:w-[45%] flex flex-col justify-center px-4 sm:px-10 xl:pl-[60px] pt-8 xl:pt-0 pb-6 xl:pb-0"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="font-serif font-semibold text-[28px] sm:text-[36px] md:text-[48px] lg:text-[72px] leading-[1.05] lg:leading-[100%] text-black"
            style={{ textShadow: "0 15.7px 16px rgba(252,238,87,.01), 0 30px 92px rgba(252,238,87,.28)" }}
          >
            India&apos;s First Authentic
            <br />
            Pohewala
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.25 }}
            className="tagline text-[16px] sm:text-[18px] md:text-[22px] lg:text-[24px] text-black mt-3 sm:mt-4 lg:mt-6"
            style={{ textShadow: "0 15.7px 16px rgba(252,238,87,.01), 0 30px 92px rgba(252,238,87,.28)" }}
          >
            Your ultimate food experience is here!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
            className="flex flex-wrap gap-3 sm:gap-4 mt-5 sm:mt-6 lg:mt-8"
          >
            <Link
              href="/contact"
              className="font-inter font-bold text-[16px] sm:text-[18px] lg:text-[20px] text-black rounded-[10px] bg-[#FCEE57] hover:-translate-y-[3px] hover:scale-[1.03] hover:bg-black hover:text-[#FCEE57] hover:shadow-[0_10px_25px_rgba(0,0,0,.18)] transition-all duration-200 flex items-center justify-center"
              style={{ width: "150px", height: "48px", maxWidth: "100%" }}
            >
              Enquire Now
            </Link>
            <Link
              href="/menu"
              className="font-inter font-bold text-[16px] sm:text-[18px] lg:text-[20px] text-black rounded-[10px] bg-white border-2 border-black hover:-translate-y-[3px] hover:scale-[1.03] hover:bg-black hover:text-white hover:shadow-[0_10px_25px_rgba(0,0,0,.18)] transition-all duration-200 flex items-center justify-center"
              style={{ width: "150px", height: "48px", maxWidth: "100%" }}
            >
              Our Menu
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Composition - Desktop */}
        <div
          ref={desktopRef}
          className="hidden xl:block absolute inset-0 w-full h-full pointer-events-none"
        >
          <div
            className="absolute left-0 top-0 w-full h-full"
            style={{
              transform: `scale(${desktopScale})`,
              transformOrigin: "806px 267px",
            }}
          >
            {/* Rotating dashed circular orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute"
              style={{
                width: "636px",
                height: "636px",
                left: "806px",
                top: "-51px",
              }}
            >
              <svg width="636" height="636" viewBox="0 0 636 636">
                <circle
                  cx="318"
                  cy="318"
                  r="317"
                  fill="none"
                  stroke="rgba(255,255,255,.75)"
                  strokeWidth="2"
                  strokeDasharray="28 26"
                />
              </svg>
            </motion.div>

            {/* Colored backing circle */}
            <div
              className="absolute rounded-full"
              style={{
                width: "522px",
                height: "522px",
                left: "863px",
                top: "6px",
                backgroundColor: "#FCEE57",
              }}
            />

            {/* Main Center Bowl with AnimatePresence */}
            <div
              className="absolute"
              style={{
                width: "543px",
                height: "503px",
                left: "853px",
                top: "-10px",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={carouselState.main.id}
                  initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.15, rotate: 8 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="w-full h-full relative"
                >
                  <Image
                    src={carouselState.main.image}
                    alt={carouselState.main.label}
                    width={600}
                    height={600}
                    className="object-contain w-full h-full scale-[1.32]"
                    loading="eager"
                    priority
                  />
                  {/* Active Variety Floating Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-2 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md text-black font-serif font-black text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-xl border border-black/10 flex items-center gap-2 whitespace-nowrap z-20 pointer-events-none"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: carouselState.main.color }}
                    />
                    <span>{carouselState.main.label}</span>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 5 Small Orbiting Bowls with generous spacing */}
            {ANGLES.map((angle, i) => {
              const p = pos(angle);
              const s = SIZES[i];
              const variant = carouselState.smalls[i];
              return (
                <MiniBowl
                  key={variant.id}
                  p={p}
                  size={s}
                  variant={variant}
                  borderWidth={3}
                  delay={0.4 + i * 0.08}
                  onClick={() => handleSmallClick(i)}
                />
              );
            })}
          </div>
        </div>

        {/* Right Composition - Mobile (mirrors desktop) */}
        <div className="block xl:hidden relative w-full px-4 pb-8 overflow-visible">
          <div
            ref={mobileRef}
            className="relative mx-auto"
            style={{ width: "380px", maxWidth: "100%", height: `${400 * mobileScale}px` }}
          >
            <div
              className="absolute left-0 top-0"
              style={{
                width: "380px",
                height: "400px",
                transform: `scale(${mobileScale})`,
                transformOrigin: "left top",
              }}
            >
              {/* Rotating dashed circle */}
              <div
                className="absolute"
                style={{ width: "350px", height: "350px", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full"
                >
                  <svg width="350" height="350" viewBox="0 0 350 350">
                    <circle
                      cx="175"
                      cy="175"
                      r="174"
                      fill="none"
                      stroke="rgba(255,255,255,.75)"
                      strokeWidth="2"
                      strokeDasharray="15 14"
                    />
                  </svg>
                </motion.div>
              </div>

              {/* Colored backing circle */}
              <div
                className="absolute rounded-full"
                style={{
                  width: "287px",
                  height: "287px",
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  backgroundColor: "#FCEE57",
                }}
              />

              {/* Main center bowl */}
              <div
                className="absolute"
                style={{
                  width: "320px",
                  height: "310px",
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={carouselState.main.id}
                    initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 1.15, rotate: 8 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="w-full h-full relative"
                  >
                    <Image
                      src={carouselState.main.image}
                      alt={carouselState.main.label}
                      width={400}
                      height={400}
                      className="object-contain w-full h-full scale-[1.32]"
                      loading="eager"
                      priority
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-2 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md text-black font-serif font-black text-[11px] px-3 py-1 rounded-full shadow-lg border border-black/10 flex items-center gap-1.5 whitespace-nowrap z-20 pointer-events-none"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: carouselState.main.color }}
                      />
                      <span>{carouselState.main.label}</span>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 5 Small Bowls with spacing on mobile */}
              {ANGLES.map((angle, i) => {
                const s = SIZES[i] * 0.44;
                const rad = (angle * Math.PI) / 180;
                const variant = carouselState.smalls[i];
                return (
                  <MiniBowl
                    key={variant.id}
                    p={{ x: 190 + 175 * Math.cos(rad), y: 205 + 175 * Math.sin(rad) }}
                    size={s}
                    variant={variant}
                    borderWidth={3}
                    delay={0.25 + i * 0.06}
                    onClick={() => handleSmallClick(i)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
