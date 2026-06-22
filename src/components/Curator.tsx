import React, { useState, useEffect } from "react";
import { Sparkles, X, Compass, ArrowRight, ShieldCheck, RefreshCw, Feather, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ScentProfile } from "../types";

interface CuratorProps {
  isOpen: boolean;
  onClose: () => void;
  onViewCollection: () => void;
}

export default function Curator({ isOpen, onClose, onViewCollection }: CuratorProps) {
  const [mood, setMood] = useState("");
  const [elements, setElements] = useState("wood");
  const [intensity, setIntensity] = useState("Balanced");
  const [occasion, setOccasion] = useState("Signature Daily");

  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [isCurationLoading, setIsCurationLoading] = useState(false);
  const [curatedProfile, setCuratedProfile] = useState<ScentProfile | null>(null);
  const [curationError, setCurationError] = useState("");

  const presets = [
    { text: "A wet autumn afternoon in a private castle library.", element: "wood" },
    { text: "Luminous sunbeams cutting through wild jasmine gardens at dawn.", element: "flower" },
    { text: "Sparkling Mediterranean ocean wind moving through orange groves.", element: "citrus" },
    { text: "A mysterious, smoky evening candle lit bar with velvet drapery.", element: "amber" }
  ];

  const loadingMessages = [
    "Dissolving absolute concrete elements in organic beet alcohol...",
    "Stirring concentrates under a sealed vacuum dome...",
    "Triggering glacia cold-shock down to -4°C to precipitate waxes...",
    "Filtering micro-compounds through multi-stage cellulose sheets...",
    "Decanting bespoke extrait de parfum into dark crystalline flacon..."
  ];

  // Progression calculation for the "Macerating" loader
  useEffect(() => {
    if (!isCurationLoading) return;

    setLoadingStep(0);
    setLoadingPercent(0);

    const interval = setInterval(() => {
      setLoadingPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = prev + 1;
        // Map percent ranges to custom loading state messages index
        if (next < 25) setLoadingStep(0);
        else if (next < 50) setLoadingStep(1);
        else if (next < 70) setLoadingStep(2);
        else if (next < 90) setLoadingStep(3);
        else setLoadingStep(4);
        return next;
      });
    }, 45); // Takes around 4.5 seconds

    return () => clearInterval(interval);
  }, [isCurationLoading]);

  const handleCurate = async () => {
    if (!mood.trim()) {
      setCurationError("Please share any sensory mood or memory description first.");
      return;
    }

    setCurationError("");
    setCuratedProfile(null);
    setIsCurationLoading(true);

    try {
      const response = await fetch("/api/curator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood, elements, intensity, occasion }),
      });

      if (response.ok) {
        const data = await response.json();
        // Hold the display outcome until loading progress animation concludes!
        setTimeout(() => {
          setCuratedProfile(data);
          setIsCurationLoading(false);
        }, 4600);
      } else {
        const err = await response.json();
        setCurationError(err.error || "House alchemist has encountered an exception.");
        setIsCurationLoading(false);
      }
    } catch (e) {
      setCurationError("Server communications timed out. Please try curation again.");
      setIsCurationLoading(false);
    }
  };

  const handleReset = () => {
    setMood("");
    setElements("wood");
    setIntensity("Balanced");
    setOccasion("Signature Daily");
    setCuratedProfile(null);
    setCurationError("");
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
      id="curator-modal-ambient-overlay"
    >
      <div className="bg-[#090a0f] border border-white/[0.08] rounded-3xl w-full max-w-4xl overflow-hidden relative shadow-2xl flex flex-col lg:flex-row shadow-gold-500/[0.01]">
        
        {/* Left sensory branding graphics (3 col) */}
        <div className="lg:w-2/5 p-8 bg-gradient-to-b from-[#11131a] to-[#07080b] border-b lg:border-b-0 lg:border-r border-white/[0.06] flex flex-col justify-between space-y-12 shrink-0">
          <div className="space-y-4">
            <span className="font-mono text-[9px] text-gold-500 uppercase tracking-widest block font-bold">DIGITAL ALCHEMIST</span>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-gold-400 animate-pulse" />
              <h2 className="font-serif text-2xl md:text-3xl text-white font-light">Olfactory Curator</h2>
            </div>
            <p className="text-gray-400 font-sans font-light text-xs leading-relaxed">
              Experience Bespoke curation. Synthesizing traditional French perfume structure 
              with our generative sensory advisor. Just share a mood, desire, or abstract memory.
            </p>
          </div>

          {/* Quick presets list help */}
          <div className="space-y-3">
            <span className="font-mono text-[9px] text-gray-500 uppercase block tracking-wider">SAMPLE MOOD PROMPTS:</span>
            <div className="space-y-2">
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setMood(p.text);
                    setElements(p.element);
                  }}
                  className="w-full text-left p-3 rounded-lg bg-white/[0.01] hover:bg-white/[0.03] border border-white/[0.03] hover:border-gold-500/20 text-[10.5px] text-gray-300 transition-all leading-normal cursor-pointer"
                >
                  &ldquo;{p.text}&rdquo;
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/[0.05] flex items-center space-x-2 text-[10px] font-mono text-gray-500 uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
            <span>Server Proxy Security Active</span>
          </div>
        </div>

        {/* Right input forms/output page (7 col) */}
        <div className="lg:w-3/5 p-8 relative flex flex-col justify-center min-h-[500px]" id="curator-workspace-section">
          
          {/* Close button */}
          <button
            onClick={onClose}
            id="close-curator-btn"
            className="absolute top-6 right-6 text-gray-400 hover:text-white uppercase font-mono text-[10px] tracking-widest flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <span>[ Close ]</span>
            <X className="w-3.5 h-3.5" />
          </button>

          <AnimatePresence mode="wait">
            
            {/* Phase 1: Inputs entry */}
            {!isCurationLoading && !curatedProfile && (
              <motion.div
                key="phase-input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <label className="font-mono text-[9px] text-gold-500 uppercase tracking-widest block font-bold">1. SHARE A SENSORY MOOD OR MEMORY *</label>
                  <textarea
                    rows={3}
                    required
                    id="curator-mood-input"
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    placeholder="Describe a feeling, a moment, a specific sky, or temperature... e.g., Sitting inside a warm mahogany library, heavy thunderstorm outside, with a glass of dry spiced cognac."
                    className="w-full bg-[#0a0b0e] border border-white/[0.08] focus:border-gold-500/50 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none placeholder-gray-600 resize-none leading-relaxed transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-gold-500 uppercase tracking-widest block font-bold">2. CORE SCAFFOLD FAMILY</label>
                    <select
                      value={elements}
                      onChange={(e) => setElements(e.target.value)}
                      className="w-full bg-[#0a0b0e] border border-white/[0.08] focus:border-gold-500/50 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none transition-all cursor-pointer"
                    >
                      <option value="wood">Rich Precious Aged Woods (Oud, Santal)</option>
                      <option value="flower">Opulent Dawn Florals (Jasmine, Rose de Mai)</option>
                      <option value="citrus">Sparkling Coastal Citrus (Calabrian Bergamot)</option>
                      <option value="amber">Warm Resinous Spiced Oriental Amber</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-gold-500 uppercase tracking-widest block font-bold">3. INTENSITY STRENGTH</label>
                    <div className="flex space-x-1 bg-[#0a0b0e] border border-white/[0.08] rounded-xl p-1">
                      {["Subtle", "Balanced", "Intense"].map((st) => (
                        <button
                          type="button"
                          key={st}
                          onClick={() => setIntensity(st)}
                          className={`flex-1 py-2 text-[10px] font-mono uppercase rounded-lg transition-colors cursor-pointer ${
                            intensity === st
                              ? "bg-gold-500 text-black font-semibold"
                              : "text-gray-400 hover:text-white"
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[9px] text-gold-500 uppercase tracking-widest block font-bold">4. OCCASION CHARACTER</label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full bg-[#0a0b0e] border border-white/[0.08] focus:border-gold-500/50 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="Signature Daily">Signature Daily (Velvety, memorable balance)</option>
                    <option value="Nocturnal Gala">Nocturnal Gala (Bold, mysterious trails, heavy dry down)</option>
                    <option value="Solitary Meditation">Solitary Meditation (Dry cedar, calming woods, intimate scent skin)</option>
                    <option value="Romantic Rendezvous">Romantic Rendezvous (Hypnotic warm sillage, rich honeys)</option>
                  </select>
                </div>

                {curationError && (
                  <p className="text-red-400 font-mono text-[10px] uppercase tracking-wide">{curationError}</p>
                )}

                <button
                  onClick={handleCurate}
                  id="curation-trigger-btn"
                  className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-400 hover:scale-102 hover:shadow-gold-500/10 text-black text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 animate-pulse text-black" />
                  <span>Synthesize Bespoke Scent</span>
                </button>
              </motion.div>
            )}

            {/* Phase 2: Maceration Loader */}
            {isCurationLoading && (
              <motion.div
                key="phase-loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center space-y-6 py-12"
                id="curator-loading-maceration-screen"
              >
                <Compass className="w-16 h-16 text-gold-500 animate-spin-slow mb-2" />
                
                <h3 className="font-serif text-2xl text-white font-light tracking-wide italic">Macerating Scent Elements...</h3>
                
                {/* Custom status logs */}
                <div className="h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={loadingStep}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-gold-400 font-mono text-[10.5px] uppercase tracking-wider"
                    >
                      {loadingMessages[loadingStep]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Loading bar metrics */}
                <div className="w-64 max-w-full space-y-2">
                  <div className="w-full h-[3px] bg-white/[0.08] rounded-full overflow-hidden relative">
                    <motion.div 
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-600 to-gold-400 rounded-full"
                      style={{ width: `${loadingPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
                    <span>LAB ROTATION: ALCHEMY PROCESS</span>
                    <span className="text-gold-500 font-semibold">{loadingPercent}%</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Phase 3: Bespoke Outcome Scroll display! */}
            {!isCurationLoading && curatedProfile && (
              <motion.div
                key="phase-result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
                id="scent-formula-result-scroll"
              >
                <div className="border-b border-white/[0.06] pb-5 space-y-2">
                  <span className="font-mono text-[9px] text-gold-500 uppercase tracking-widest font-bold">YOUR TAILORED FORMULA</span>
                  <h2 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide italic leading-normal">
                    {curatedProfile.name}
                  </h2>
                  <p className="font-sans text-[11px] text-gold-400 uppercase tracking-[0.2em] font-mono">
                    {curatedProfile.family}
                  </p>
                </div>

                <p className="text-gray-300 font-sans font-light text-xs md:text-sm leading-relaxed">
                  {curatedProfile.description}
                </p>

                {/* Scent structure note layers */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="curated-scent-structure-blocks">
                  <div className="bg-[#0f1118]/60 border border-white/[0.03] p-4 rounded-xl space-y-1">
                    <span className="font-mono text-[8px] text-gold-500 uppercase tracking-wider block">TOP NOTES (0–2h)</span>
                    <span className="text-xs text-white block">{curatedProfile.notes.top}</span>
                  </div>
                  <div className="bg-[#0f1118]/60 border border-white/[0.03] p-4 rounded-xl space-y-1">
                    <span className="font-mono text-[8px] text-gold-500 uppercase tracking-wider block">HEART NOTES (2–6h)</span>
                    <span className="text-xs text-white block">{curatedProfile.notes.heart}</span>
                  </div>
                  <div className="bg-[#0f1118]/60 border border-white/[0.03] p-4 rounded-xl space-y-1">
                    <span className="font-mono text-[8px] text-gold-500 uppercase tracking-wider block">BASE NOTES (6–24h)</span>
                    <span className="text-xs text-white block">{curatedProfile.notes.base}</span>
                  </div>
                </div>

                {curatedProfile.pairing && (
                  <div className="bg-[#141620] border border-gold-500/10 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[8px] text-gold-500 uppercase tracking-widest block">COMPLEMENTARY EXTRAIT DE PARFUM</span>
                      <p className="text-white font-serif text-sm">We recommend pairing with <span className="font-medium text-gold-300 italic">{curatedProfile.pairing}</span></p>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onViewCollection();
                      }}
                      className="text-xs font-semibold text-gold-400 hover:text-gold-300 uppercase tracking-wider flex items-center space-x-1.5 hover:underline shrink-0"
                    >
                      <span>Explore Pairing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {curatedProfile.quote && (
                  <div className="text-center pt-2 italic text-gray-400 font-serif text-[11px]">
                    &ldquo;{curatedProfile.quote}&rdquo;
                  </div>
                )}

                {/* Dialog action CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/[0.06]">
                  <button
                    onClick={handleReset}
                    id="curator-recreate-btn"
                    className="flex-1 py-3 bg-[#11131c] hover:bg-[#161a26] border border-white/[0.08] hover:border-gold-500/20 text-gray-300 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Design another scent</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 bg-gradient-to-r from-gold-600 to-gold-400 text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:scale-101 transition-transform flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Keep bespoke profile</span>
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
