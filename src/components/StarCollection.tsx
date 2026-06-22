import React, { useState } from "react";
import { Sparkles, Calendar, ArrowRight, Eye, RefreshCw, Feather } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Perfume } from "../types";

interface StarCollectionProps {
  onBookConsultation: () => void;
}

export default function StarCollection({ onBookConsultation }: StarCollectionProps) {
  const [selectedPerfume, setSelectedPerfume] = useState<string>("velours");
  const [activeNoteLayer, setActiveNoteLayer] = useState<"all" | "top" | "heart" | "base">("all");

  const collection: Record<string, Perfume> = {
    velours: {
      id: "velours",
      name: "Velours Nocturne",
      subtitle: "Extrait de Parfum",
      family: "Mysterious Leather-Violet",
      price: "€320",
      volume: "80ml",
      description: "An evocative, velvet-smooth nocturnal trail. Deeply dark, spiced black cardamoms and crushed black pepper blend into dry, organic leather chords and exquisite night-blooming violet, settling into premium ambergris.",
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop",
      topNotes: ["Black Cardamom", "Crushed Black Pepper", "Winter Bergamot"],
      heartNotes: ["Night Violet Accord", "Rare Orris Butter", "Soft Suede"],
      baseNotes: ["Indonesian Patchouli", "Warm Cedarwood", "Natural Ambergris"],
      rarity: "Limited Batch of 400 Flacons",
      story: "Crafted during a wet autumn equinox, hoping to isolate the exact olfactory contrast between cold night air and glowing warm luxury leather."
    },
    nemoir: {
      id: "nemoir",
      name: "Nemoir Absolu",
      subtitle: "Extrait de Parfum",
      family: "Opulent Amber-Wood",
      price: "€340",
      volume: "80ml",
      description: "A dark, majestic crown jewel of our house. It features our precious double-distilled indian oud wood, enriched by warm dry resins, golden honey droplets, and luxurious burning incense, creating a warm golden haze.",
      image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=600&auto=format&fit=crop",
      topNotes: ["Caramelized Saffron", "Dried Plum Fruit", "Cinnamon Bark"],
      heartNotes: ["Precious Aged Oud Wood", "Bulgarian Rose Absolute", "Incense Smokes"],
      baseNotes: ["Sweet Madagascar Vanilla", "Rich Liquid Styrax", "Tobacco Leaf"],
      rarity: "Special Aged Batch (12 Months)",
      story: "Macerated for twelve months in oak wood barrels to allow the raw Indian Oud to lose its pharmaceutical bite and assume a velvety honey texture."
    },
    lumiere: {
      id: "lumiere",
      name: "Lumière Flou",
      subtitle: "Extrait de Parfum",
      family: "Ethereal Luminous Floral",
      price: "€300",
      volume: "80ml",
      description: "A shimmering, translucent, cloud-like escape. Airy aldehydes drift over fresh green gardenia petals, soft powdered iris flower roots, and luxurious white musks like soft winter light filter through raw silk drapes.",
      image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=600&auto=format&fit=crop",
      topNotes: ["Luminous White Aldehydes", "Galbanum Resins", "Amalfi Lemon"],
      heartNotes: ["Precious White Gardenia", "Powdery Iris Root", "Orange Blossom"],
      baseNotes: ["Sandalwood Mysore", "Soft White Musks", "Warm Amber Resin"],
      rarity: "Spring Bloom Edition",
      story: "Inspired by the serene atmosphere of mist rising off of a morning Grasse glasshouse during early spring, capturing structural glass clarity and wet floral humidity."
    }
  };

  const current = collection[selectedPerfume];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-20" id="star-collection-container">
      {/* Editorial Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="font-mono text-[10px] text-gold-500 uppercase tracking-[0.3em] block">THE EXCLUSIVES</span>
        <h1 className="font-serif text-4xl md:text-6xl text-white font-light tracking-wide">
          The Star Collection
        </h1>
        <p className="text-gray-400 font-sans font-light text-sm leading-relaxed">
          Curated in extremely low-volume batches with precious absolute oils, our signature collection 
          stands as the zenith of modern creative perfumerie.
        </p>
        <div className="w-16 h-[1px] bg-gold-500/50 mx-auto mt-6" />
      </div>

      {/* Main Interactive Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="gallery-interactive-showcase-grid">
        
        {/* Left selector sidebar (3 cols) */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-4 overflow-x-auto pb-4 lg:pb-0" id="collection-vertical-tabs">
          {Object.values(collection).map((p) => (
            <button
              key={p.id}
              id={`collection-selector-tab-${p.id}`}
              onClick={() => {
                setSelectedPerfume(p.id);
                setActiveNoteLayer("all");
              }}
              className={`w-48 lg:w-full text-left p-6 rounded-2xl border transition-all duration-300 relative shrink-0 ${
                selectedPerfume === p.id
                  ? "bg-gradient-to-b from-[#151722] to-[#0c0d12] border-gold-500/40 shadow-xl"
                  : "bg-[#0c0d12]/40 border-white/[0.04] hover:bg-white/[0.02]/30 hover:border-white/[0.08] text-gray-400 hover:text-white"
              }`}
            >
              {selectedPerfume === p.id && (
                <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-gold-400 rounded-l-2xl" />
              )}
              <span className="font-mono text-[9px] text-gold-500 tracking-wider uppercase block mb-1">
                {p.rarity?.replace(" Batch", "") || "EXCLUSIVE"}
              </span>
              <h3 className="font-serif text-lg lg:text-xl text-white font-light block truncate">
                {p.name}
              </h3>
              <p className="font-sans text-[10px] text-gray-400 truncate mt-1">{p.family}</p>
            </button>
          ))}
        </div>

        {/* Center Spotlight & Images (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-center" id="collection-image-spotlight-box">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-black border border-white/[0.05] group shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.name}
                className="w-full h-full object-cover select-none"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
              <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/[0.08]">
                <Feather className="w-3.5 h-3.5 text-gold-500" />
                <span className="font-mono text-[10px] tracking-wider uppercase">{current.rarity}</span>
              </div>
              <span className="font-serif text-lg font-light text-gold-300">{current.price}</span>
            </div>
          </div>
        </div>

        {/* Right Details Panel (4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-8" id="collection-info-details-form">
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-gold-500 uppercase tracking-widest block">{current.subtitle}</span>
              <h2 className="font-serif text-3xl md:text-4xl text-white font-light leading-snug">
                {current.name}
              </h2>
              <p className="font-sans text-xs text-gold-500 font-medium uppercase tracking-widest mt-1">{current.family}</p>
            </div>

            <p className="text-gray-300 font-sans font-light text-sm leading-relaxed">
              {current.description}
            </p>

            <blockquote className="border-l-2 border-gold-500/40 pl-4 py-1 italic font-serif text-xs text-gray-400">
              &ldquo;{current.story}&rdquo;
            </blockquote>
          </div>

          {/* Interactive Scent Notes layer switcher */}
          <div className="bg-[#0f1118] border border-white/[0.05] p-5 rounded-2xl space-y-4" id="scent-notes-layer-switcher">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-gold-500 tracking-wider">OLFACTORY ARCHITECTURE</span>
              {/* Note layer buttons */}
              <div className="flex items-center space-x-1 border border-white/[0.08] rounded-md p-0.5">
                {(["all", "top", "heart", "base"] as const).map((layer) => (
                  <button
                    key={layer}
                    onClick={() => setActiveNoteLayer(layer)}
                    className={`px-2 py-1 text-[8px] font-mono uppercase rounded transition-all cursor-pointer ${
                      activeNoteLayer === layer
                        ? "bg-gold-500 text-black font-semibold"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {layer}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <AnimatePresence mode="popLayout">
                {/* Top Notes */}
                {(activeNoteLayer === "all" || activeNoteLayer === "top") && (
                  <motion.div
                    key="top-layer"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between bg-white/[0.01] border border-white/[0.03] p-2.5 rounded-lg text-xs"
                  >
                    <span className="font-mono text-[8px] tracking-widest text-gold-400 uppercase w-14 shrink-0">TOP NOTES</span>
                    <span className="text-gray-300 text-right">{current.topNotes.join(" · ")}</span>
                  </motion.div>
                )}

                {/* Heart Notes */}
                {(activeNoteLayer === "all" || activeNoteLayer === "heart") && (
                  <motion.div
                    key="heart-layer"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between bg-white/[0.01] border border-white/[0.03] p-2.5 rounded-lg text-xs"
                  >
                    <span className="font-mono text-[8px] tracking-widest text-gold-400 uppercase w-14 shrink-0">HEART NOTES</span>
                    <span className="text-gray-300 text-right">{current.heartNotes.join(" · ")}</span>
                  </motion.div>
                )}

                {/* Base Notes */}
                {(activeNoteLayer === "all" || activeNoteLayer === "base") && (
                  <motion.div
                    key="base-layer"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between bg-white/[0.01] border border-white/[0.03] p-2.5 rounded-lg text-xs"
                  >
                    <span className="font-mono text-[8px] tracking-widest text-gold-400 uppercase w-14 shrink-0">BASE NOTES</span>
                    <span className="text-gray-300 text-right">{current.baseNotes.join(" · ")}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* CTA Link to book consultation */}
          <button
            id="book-atelier-btn-star"
            onClick={onBookConsultation}
            className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-400 text-black text-xs font-semibold uppercase tracking-wider rounded-full shadow-lg hover:shadow-gold-500/20 hover:scale-102 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book private Olfactory consultation</span>
          </button>
        </div>
      </div>
    </div>
  );
}
