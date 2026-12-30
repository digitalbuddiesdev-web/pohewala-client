"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Search,
} from "lucide-react";

export interface BranchLocation {
  name: string;
  area: string;
  url: string;
}

export interface CityOutlet {
  id: number;
  stateId: string;
  city: string;
  image: string;
  count: number;
  locations?: BranchLocation[];
}

const states = [
  { id: "mh", label: "Maharashtra" },
  { id: "cg", label: "Chhattisgarh" },
  { id: "mp", label: "Madhya Pradesh" },
  { id: "ka", label: "Karnataka" },
  { id: "gj", label: "Gujarat" },
];

const outlets: CityOutlet[] = [
  {
    id: 1,
    stateId: "mh",
    city: "Pune",
    image: "/images/store-outlets.webp",
    count: 2,
    locations: [
      {
        name: "Pohewala - Narayan Peth",
        area: "Narayan Peth, Pune",
        url: "https://share.google/7Azl9hXzvsN18jYJs",
      },
      {
        name: "Pohewala - Wakad",
        area: "Wakad, Pune",
        url: "https://share.google/98hsguA5HQ8UbzPbf",
      },
    ],
  },
  {
    id: 2,
    stateId: "mh",
    city: "Nagpur",
    image: "/images/store-outlets.webp",
    count: 18,
    locations: [
      {
        name: "Pohewala - Sitabuldi",
        area: "Sitabuldi, Nagpur",
        url: "https://share.google/dSXmAFureUmR45Y1F",
      },
      {
        name: "Pohewala - Sadar",
        area: "Sadar, Nagpur",
        url: "https://share.google/BFnd3zJXIPFVoA4zC",
      },
      {
        name: "Pohewala - Lokmat Square",
        area: "Lokmat Square, Wardha Road, Nagpur",
        url: "https://share.google/4i8ehEk7nn0EpLLKX",
      },
      {
        name: "Pohewala - Traffic Park",
        area: "Traffic Park, Dharampeth, Nagpur",
        url: "https://share.google/8M8SGBseQ3C3Wzxs8",
      },
      {
        name: "Pohewala - Khamla",
        area: "Khamla, Nagpur",
        url: "https://share.google/royUSOlkeBbkP6egU",
      },
      {
        name: "Pohewala - Medical Square Branch",
        area: "Medical Square, Nagpur",
        url: "https://share.google/YJTZeadvZF8Seal8z",
      },
      {
        name: "Pohewala - CA Road Branch",
        area: "Central Avenue Road, Nagpur",
        url: "https://share.google/ioodTe0p3GMapAcMm",
      },
      {
        name: "Pohewala - Friends Colony",
        area: "Katol Road, Friends Colony, Nagpur",
        url: "https://share.google/UYwBItAaxekaEDsK2",
      },
      {
        name: "Pohewala - Wardhaman Nagar",
        area: "Wardhaman Nagar, Nagpur",
        url: "https://share.google/jOO54OIV8GfIIkqkU",
      },
      {
        name: "Pohewala - Jaripatka",
        area: "Jaripatka, Nagpur",
        url: "https://share.google/LDi4sMiRcOFpW5VER",
      },
      {
        name: "Pohewala - Manewada",
        area: "Manewada, Nagpur",
        url: "https://share.google/n85YCimSPInbQypEV",
      },
      {
        name: "Pohewala - Hudkeshwar",
        area: "Hudkeshwar Road, Nagpur",
        url: "https://share.google/A4QdXVz6kjSs49LRP",
      },
      {
        name: "Pohewala - Hingna",
        area: "Hingna Road, Nagpur",
        url: "https://share.google/xHmTVzQ5M1UP3Ivre",
      },
      {
        name: "Pohewala - Zingabai Takli",
        area: "Zingabai Takli, Godhani Road, Nagpur",
        url: "https://share.google/xHDKYYfGOR3VCQO41",
      },
      {
        name: "Pohewala - Teachers Colony",
        area: "Teachers Colony, Nagpur",
        url: "https://share.google/0LqV2w56oTkGlOOiP",
      },
      {
        name: "Pohewala - Sports Cafe",
        area: "Sports Cafe Outlet, Nagpur",
        url: "https://share.google/Yze3ZZeceY3Mrb32E",
      },
      {
        name: "Pohewala - Central Outlet",
        area: "Central Nagpur",
        url: "https://share.google/J0cxuDI7SQsuQ4QUo",
      },
      {
        name: "Pohewala - Taj Nagar / Head Outlet",
        area: "Taj Nagar, near Tukdogi Putla Square, Nagpur",
        url: "https://share.google/UAk3o4VVEiKUFmGIW",
      },
    ],
  },
  {
    id: 3,
    stateId: "mh",
    city: "Mumbai",
    image: "/images/store-outlets.webp",
    count: 2,
    locations: [
      {
        name: "Pohewala - Kandivali (East)",
        area: "Kandivali East, Mumbai",
        url: "https://share.google/1dQM97zRiaEaDf3zh",
      },
      {
        name: "Pohewala - Kandivali (West)",
        area: "Kandivali West, Mumbai",
        url: "https://share.google/Qnxcm1M4JVHqc2HNw",
      },
    ],
  },
  {
    id: 4,
    stateId: "mh",
    city: "Jalna",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Jalna",
        area: "Jalna, Maharashtra",
        url: "https://share.google/Mkcl9bzAPU6OFxkrX",
      },
    ],
  },
  {
    id: 5,
    stateId: "mh",
    city: "Akola",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Akola",
        area: "Akola, Maharashtra",
        url: "https://share.google/2HbjhWHu9ZCMY0CUf",
      },
    ],
  },
  {
    id: 6,
    stateId: "mh",
    city: "Wardha",
    image: "/images/store-outlets.webp",
    count: 2,
    locations: [
      {
        name: "Pohewala - Sawangi",
        area: "Paloti-Wardha Rd, near Adani Institute, Sawangi (Meghe), Wardha",
        url: "https://share.google/1k6myXhg2ptPcMuvo",
      },
      {
        name: "Pohewala - Hinganghat",
        area: "Hinganghat, Wardha District, Maharashtra",
        url: "https://share.google/mK7ouQR28Bl8A2OTO",
      },
    ],
  },
  {
    id: 7,
    stateId: "mh",
    city: "Amravati",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Amravati",
        area: "Amravati, Maharashtra",
        url: "https://share.google/DfZApx7RZmdPGMzbm",
      },
    ],
  },
  {
    id: 8,
    stateId: "mh",
    city: "Ballarpur",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Ballarpur",
        area: "Ballarpur, Chandrapur District, Maharashtra",
        url: "https://share.google/INq84Uo7w1IbZlETm",
      },
    ],
  },
  {
    id: 15,
    stateId: "mh",
    city: "Gadchiroli",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Gadchiroli",
        area: "Dhanora Rd, near Vaibhav Hotel, Ramnagar, Gadchiroli",
        url: "https://share.google/3tB9uhFCnYgw3Y25A",
      },
    ],
  },
  {
    id: 9,
    stateId: "ka",
    city: "Bangalore",
    image: "/images/store-outlets.webp",
    count: 3,
    locations: [
      {
        name: "Pohewala - Kadubeesanahalli",
        area: "Kadubeesanahalli, Outer Ring Road, Bengaluru",
        url: "https://share.google/7syUrjBIbfDPiRByt",
      },
      {
        name: "Pohewala - HSR Layout",
        area: "HSR Layout, Bengaluru",
        url: "https://share.google/qzp1OYbMnqOQnwnfz",
      },
      {
        name: "Pohewala - Ibbaluru",
        area: "Ibbaluru, Bellandur, Bengaluru",
        url: "https://share.google/Aqhp5xqLFK0eoTMqO",
      },
    ],
  },
  {
    id: 10,
    stateId: "cg",
    city: "Raigarh",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Raigarh",
        area: "Raigarh, Chhattisgarh",
        url: "https://share.google/ORZMR8A3zmLDbX3Kg",
      },
    ],
  },
  {
    id: 11,
    stateId: "cg",
    city: "Geedam",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Geedam",
        area: "Geedam, Dantewada, Chhattisgarh",
        url: "https://share.google/4WodqyMz3zw7FD4vx",
      },
    ],
  },
  {
    id: 12,
    stateId: "cg",
    city: "Raipur",
    image: "/images/store-outlets.webp",
    count: 4,
    locations: [
      {
        name: "Pohewala - Raipur Outlets",
        area: "Raipur, Chhattisgarh",
        url: "https://www.google.com/maps/search/Pohewala+Raipur",
      },
    ],
  },
  {
    id: 13,
    stateId: "mp",
    city: "Pench",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Pench",
        area: "Pench National Park region, Madhya Pradesh",
        url: "https://www.google.com/maps/search/Pohewala+Pench",
      },
    ],
  },
  {
    id: 14,
    stateId: "gj",
    city: "Gandhinagar",
    image: "/images/store-outlets.webp",
    count: 1,
    locations: [
      {
        name: "Pohewala - Gandhinagar",
        area: "Gandhinagar, Gujarat",
        url: "https://www.google.com/maps/search/Pohewala+Gandhinagar",
      },
    ],
  },
];

function AnimatedCount({ to }: { to: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 800;
    const step = 16;
    const total = Math.ceil(duration / step);
    const inc = to / total;
    const timer = setInterval(() => {
      start += inc;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, to]);

  return <span ref={ref}>{count}</span>;
}

export const FindPohewalaSection: React.FC = () => {
  const [activeState, setActiveState] = useState("mh");
  const [selectedCity, setSelectedCity] = useState<CityOutlet | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const visibleOutlets = outlets.filter((o) => o.stateId === activeState);

  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 4000,
        stopOnInteraction: true,
        stopOnMouseEnter: true,
        stopOnLastSnap: true,
      }),
    []
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [autoplay]);

  useEffect(() => {
    emblaApi?.reInit();
    emblaApi?.scrollTo(0, true);
  }, [activeState, emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const handleMouseEnter = useCallback(() => {
    emblaApi?.plugins()?.autoplay?.stop();
  }, [emblaApi]);

  const handleMouseLeave = useCallback(() => {
    emblaApi?.plugins()?.autoplay?.play();
  }, [emblaApi]);

  const filteredLocations = useMemo(() => {
    if (!selectedCity?.locations) return [];
    if (!searchQuery.trim()) return selectedCity.locations;
    const q = searchQuery.toLowerCase();
    return selectedCity.locations.filter(
      (loc) => loc.name.toLowerCase().includes(q) || loc.area.toLowerCase().includes(q)
    );
  }, [selectedCity, searchQuery]);

  return (
    <section className="relative w-full overflow-visible">
      {/* Yellow background with notch */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#FCEE57",
          clipPath: "polygon(0 0, 44% 0, 56% 70px, 100% 70px, 100% 100%, 0 100%)",
        }}
      />

      {/* Left leaf */}
      <div
        className="absolute z-5 pointer-events-none hidden md:block"
        style={{
          width: "clamp(100px, 12vw, 175px)",
          height: "auto",
          left: 0,
          top: "-160px",
          transform: "translate(-35%, 0) rotate(-18deg)",
          filter: "drop-shadow(0 8px 18px rgba(0,0,0,.18))",
          animation: "bowl-float 4s ease-in-out infinite",
        }}
      >
        <Image src="/images/left-leaf.webp" alt="" width={390} height={901} className="w-full h-auto" />
      </div>

      {/* Right leaf */}
      <div
        className="absolute z-5 pointer-events-none hidden md:block"
        style={{
          width: "clamp(100px, 12vw, 175px)",
          height: "auto",
          right: 0,
          top: "-160px",
          transform: "translate(35%, 0) rotate(18deg)",
          filter: "drop-shadow(0 8px 18px rgba(0,0,0,.18))",
          animation: "bowl-float 4s ease-in-out infinite",
        }}
      >
        <Image src="/images/right-leaf.webp" alt="" width={348} height={854} className="w-full h-auto" />
      </div>

      {/* Floating bowl badge */}
      <div
        className="absolute z-10"
        style={{ left: "50%", top: "30px", transform: "translate(-50%, -50%)" }}
      >
        <div style={{ animation: "bowl-float 4s ease-in-out infinite" }}>
          <div
            className="rounded-full bg-white flex items-center justify-center overflow-visible"
            style={{
              width: "clamp(90px, 14vw, 140px)",
              height: "clamp(90px, 14vw, 140px)",
              border: "clamp(5px, .6vw, 8px) solid #fff",
              boxShadow: "0 8px 24px rgba(0,0,0,.18), 0 4px 10px rgba(0,0,0,.08)",
            }}
          >
            <Image
              src="/images/poha-bowl-small.webp"
              alt="Poha Bowl"
              width={496}
              height={479}
              className="object-contain w-[85%] h-[85%] scale-[1.5]"
            />
          </div>
        </div>
      </div>

      {/* Heading + Tabs */}
      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 sm:px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-serif font-bold text-[26px] sm:text-[30px] md:text-[38px] lg:text-[48px] xl:text-[56px] leading-[1.15] lg:leading-[1.1] text-[#000000] pt-[80px] sm:pt-[90px] md:pt-[120px] lg:pt-[180px] xl:pt-[220px]"
        >
          Find Pohewala, Wherever You Are
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.15 }}
          className="flex gap-3 sm:gap-4 mt-5 sm:mt-6 md:mt-[28px] overflow-x-auto pb-2 scrollbar-none"
        >
          {states.map((s) => {
            const isActive = s.id === activeState;
            return (
              <button
                key={s.id}
                onClick={() => setActiveState(s.id)}
                className={`shrink-0 h-10 sm:h-12 rounded-[10px] font-semibold text-[13px] sm:text-[15px] px-4 sm:px-6 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-white text-black shadow-[0_4px_16px_rgba(252,238,87,.4)]"
                    : "bg-[#FFFFFF] text-[#666666] border border-black/8 hover:bg-white"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Carousel */}
      <div
        className="relative z-10 mt-6 sm:mt-8 md:mt-10 lg:mt-[40px]"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="embla-container">
            {visibleOutlets.map((o, i) => {
              const hasMultiple = (o.locations?.length ?? 0) > 1;
              const directUrl = o.locations?.[0]?.url;

              const cardContent = (
                <div className="bg-white/80 backdrop-blur-md rounded-[16px] sm:rounded-[18px] p-[10px] sm:p-[12px] shadow-[0_8px_32px_rgba(0,0,0,.1)] transition-all duration-400 ease-out hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(252,238,87,.25)] border border-white/60 h-full flex flex-col">
                  <div
                    className="relative rounded-[12px] sm:rounded-[14px] overflow-hidden"
                    style={{ aspectRatio: "4/3", minHeight: "160px" }}
                  >
                    <Image
                      src={o.image}
                      alt={o.city}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      sizes="(max-width: 480px) 85vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      loading={i < 4 ? "eager" : "lazy"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/40 via-transparent to-transparent" />
                    <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                      <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#FCEE57] to-[#FCEE57] text-[#000000] text-[10px] sm:text-[11px] font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-[0_4px_12px_rgba(252,238,87,.3)] transition-transform duration-300 ease-out group-hover:scale-105">
                        <span className="w-2 h-2 rounded-full bg-current opacity-60" />
                        <AnimatedCount to={o.count} /> Outlet{o.count > 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FCEE57] to-transparent" />
                  </div>
                  <div className="py-2 sm:py-3 px-1 sm:px-1.5 flex flex-col flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif font-bold text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-[#000000] leading-tight relative">
                        {o.city}
                        <span className="block w-6 sm:w-8 h-[2px] bg-[#FCEE57] mt-1 rounded-full transition-all duration-300 group-hover:w-8 sm:group-hover:w-12" />
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 mt-auto pt-2 sm:pt-3 text-[#666666] text-[11px] sm:text-[12px] font-semibold group-hover:text-[#000000] transition-colors duration-300">
                      <MapPin size={12} className="sm:w-[14px] sm:h-[14px] text-black" />
                      <span className="flex-1">
                        {hasMultiple ? `View All ${o.count} Outlets` : "Open in Google Maps"}
                      </span>
                      <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full bg-[#FCEE57]/20 flex items-center justify-center group-hover:bg-[#FCEE57] transition-all duration-300 group-hover:translate-x-0.5">
                        {hasMultiple ? (
                          <ArrowRight
                            size={10}
                            strokeWidth={2.5}
                            className="text-[#000000] sm:w-[11px] sm:h-[11px] lg:w-[12px] lg:h-[12px]"
                          />
                        ) : (
                          <ExternalLink
                            size={10}
                            strokeWidth={2.5}
                            className="text-[#000000] sm:w-[11px] sm:h-[11px] lg:w-[12px] lg:h-[12px]"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );

              return (
                <div key={o.id} className="embla-slide shrink-0">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
                    className="group h-full"
                  >
                    {hasMultiple ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCity(o);
                          setSearchQuery("");
                        }}
                        className="w-full h-full text-left cursor-pointer focus:outline-none"
                      >
                        {cardContent}
                      </button>
                    ) : (
                      <a
                        href={directUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block h-full cursor-pointer focus:outline-none"
                      >
                        {cardContent}
                      </a>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="relative z-10 flex justify-center gap-4 sm:gap-5 pt-6 sm:pt-8 pb-8 sm:pb-12 md:pb-16">
        <button
          onClick={scrollPrev}
          className="w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] md:w-[44px] md:h-[44px] rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,.1)] flex items-center justify-center hover:scale-110 hover:shadow-[0_4px_20px_rgba(252,238,87,.3)] transition-all duration-300 active:scale-95 cursor-pointer"
          aria-label="Previous outlets"
        >
          <ChevronLeft
            size={14}
            strokeWidth={2.5}
            className="text-[#666666] sm:w-[16px] sm:h-[16px] md:w-[18px] md:h-[18px]"
          />
        </button>
        <button
          onClick={scrollNext}
          className="w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] md:w-[44px] md:h-[44px] rounded-full bg-[#000000] shadow-[0_4px_16px_rgba(0,0,0,.15)] flex items-center justify-center hover:scale-110 hover:shadow-[0_4px_20px_rgba(252,238,87,.25)] transition-all duration-300 active:scale-95 cursor-pointer"
          aria-label="Next outlets"
        >
          <ChevronRight
            size={14}
            strokeWidth={2.5}
            className="text-white sm:w-[16px] sm:h-[16px] md:w-[18px] md:h-[18px]"
          />
        </button>
      </div>

      {/* Outlet Locations Modal for Cities with Multiple Branches */}
      <AnimatePresence>
        {selectedCity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-2xl bg-black border-2 border-[#FCEE57] rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-7 text-white flex flex-col max-h-[85vh] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCity(null)}
                className="absolute top-4 sm:top-5 right-4 sm:right-5 text-[#BCBCBC] hover:text-white p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="border-b border-[#666666]/40 pb-4 pr-10">
                <span className="text-xs text-[#FCEE57] uppercase font-bold tracking-wider">
                  Pohewala Outlets
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white font-serif mt-0.5">
                  {selectedCity.city} Branches
                </h3>
                <p className="text-xs sm:text-sm text-[#BCBCBC] mt-1">
                  Choose an outlet below to view directions on Google Maps ({selectedCity.locations?.length ?? 0} total)
                </p>

                {/* Search / Filter Input */}
                {(selectedCity.locations?.length ?? 0) > 4 && (
                  <div className="relative mt-3.5">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BCBCBC]" />
                    <input
                      type="text"
                      placeholder="Search branch by area or landmark..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-[#BCBCBC] focus:outline-none focus:border-[#FCEE57] focus:ring-1 focus:ring-[#FCEE57]"
                    />
                  </div>
                )}
              </div>

              {/* Branch List */}
              <div className="overflow-y-auto space-y-2.5 sm:space-y-3 pt-4 pr-1 my-2 flex-1 scrollbar-thin">
                {filteredLocations.map((loc, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/10 hover:border-[#FCEE57]/80 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition hover:bg-white/10 group"
                  >
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#FCEE57] shrink-0" />
                        <h4 className="font-bold text-white text-sm sm:text-base truncate group-hover:text-[#FCEE57] transition-colors">
                          {loc.name}
                        </h4>
                      </div>
                      <p className="text-xs text-[#BCBCBC] pl-6 truncate">{loc.area}</p>
                    </div>

                    <a
                      href={loc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-[#FCEE57] hover:bg-white text-black font-bold text-xs sm:text-sm px-4 py-2 rounded-lg shadow transition shrink-0 cursor-pointer"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}

                {filteredLocations.length === 0 && (
                  <div className="text-center py-8 text-[#BCBCBC] text-sm">
                    No branches found matching &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>

              {/* Modal Footer Note */}
              <div className="border-t border-[#666666]/30 pt-3 text-center">
                <p className="text-[11px] sm:text-xs text-[#BCBCBC]">
                  Tap &ldquo;Get Directions&rdquo; to open the live Google Maps navigation for each Pohewala branch.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
