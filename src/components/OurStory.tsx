import React, { useState } from "react";
import { Sparkles, Calendar, Mail, CheckCircle2, FlaskConical, Filter, Snowflake } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function OurStory() {
  const [activeMaterial, setActiveMaterial] = useState<number>(0);
  const [emailSub, setEmailSub] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [errorSub, setErrorSub] = useState("");

  const materials = [
    {
      name: "Grandiflorum Jasmine",
      harvest: "August to October (At Dawn)",
      cycle: "Extracting 1kg of absolute requires over 7 million handpicked flowers.",
      origin: "Atelier Domain, Grasse",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=500&auto=format&fit=crop",
      desc: "Distinguished by an intensely floral, heavy, sweet-green honey fragrance. Known as 'La Reine de Grasse' (The Queen of Grasse). Our absolute undergoes a solvent-free vacuum capture process to protect volatile topnotes."
    },
    {
      name: "Aged Assam Oud",
      harvest: "Decennial Aging (Ten-Year Cycles)",
      cycle: "Aged in French Oak barrels for 12 months post-extraction.",
      origin: "Assam Forest Range, East India",
      image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=500&auto=format&fit=crop",
      desc: "Our Oud Wood is harvested naturally from ancient Aquilaria trees. Distilled traditionally over direct-fire copper alembics, it is then imported to Grasse to undergo continuous aging, eliminating barnyard notes and gaining velvet depth."
    },
    {
      name: "Calabrian Winter Bergamot",
      harvest: "November to February",
      cycle: "Cold-press peel extraction with hand sponge filtration.",
      origin: "Reggio Calabria, Southern Italy",
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=500&auto=format&fit=crop",
      desc: "Cultivated on exclusive family-owned groves overlooking the Ionian Sea. Harvested strictly in the cold winter months when the essential oil concentration is highest and features its signature green, peppered aromatic crispness."
    }
  ];

  const alchemySteps = [
    {
      title: "1. Maceration",
      duration: "6 weeks to 3 months",
      icon: FlaskConical,
      desc: "The raw fragrance concentrate is blended with organic beet alcohol inside large stainless steel vessels. This period allows the molecular links to fuse and settle, resolving raw, disconnected facets into cohesive olfactory accords."
    },
    {
      title: "2. Chilling (Glacia)",
      duration: "48 hours under -4°C",
      icon: Snowflake,
      desc: "The matured fragrance oil is cooled down to drop temperature. This cold-shock precipitates physical waxes, redundant plant solids, and resinous sediment, isolating pure liquid clarity without altering fragile top note molecules."
    },
    {
      title: "3. Precision Filtration",
      duration: "Multi-stage microns",
      icon: Filter,
      desc: "Using traditional cellulosic filter papers, the chilled liquid is pumped through sterile, pressurized chambers. It removes the coagulated micro-solids, yielding an incredibly clear, stable, and highly resistant liquid extrait."
    }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub || !emailSub.includes("@")) {
      setErrorSub("Please enter a valid boutique registration email.");
      return;
    }
    setErrorSub("");
    setIsSubscribed(true);
    // Persist newsletter sub locally
    const subs = JSON.parse(localStorage.getItem("newsletter_subs") || "[]");
    subs.push({ email: emailSub, date: new Date().toISOString() });
    localStorage.setItem("newsletter_subs", JSON.stringify(subs));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-24" id="our-story-page-container">
      {/* Editorial Title */}
      <section className="text-center space-y-6 max-w-3xl mx-auto" id="story-heritage-introduction">
        <span className="font-mono text-[10px] text-gold-500 uppercase tracking-[0.3em] block">OUR HERITAGE</span>
        <h1 className="font-serif text-4xl md:text-7xl text-white font-light leading-tight">
          The Cradle of <br />
          <span className="font-serif italic font-light text-gold-100">Haute Parfumerie</span>
        </h1>
        <p className="text-gray-300 font-sans font-light text-sm md:text-base leading-relaxed">
          Stretching back centuries, our house draws directly from the exceptional microclimates surrounding 
          Grasse, France. Sheltered by the foothills of the Maritime Alps and warmed by the nearby Mediterranean, 
          this land cultivates ingredients possessing unparalleled complexity.
        </p>
        <div className="w-16 h-[1px] bg-gold-500/50 mx-auto mt-6" />
      </section>

      {/* Rare Materials Interactive Explorer */}
      <section className="space-y-12" id="rare-materials-explorer">
        <div className="text-center space-y-2">
          <span className="font-mono text-[9px] text-gold-500 uppercase tracking-widest block font-bold">THE SOURCING EXPEDITIOUS</span>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-light">The Rare Materials</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6" id="rare-materials-layout-grid">
          {/* Sourcing Navigation Sidebar */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3 overflow-x-auto pb-4 lg:pb-0" id="materials-tabs">
            {materials.map((mat, idx) => (
              <button
                key={mat.name}
                id={`material-btn-${idx}`}
                onClick={() => setActiveMaterial(idx)}
                className={`text-left p-6 rounded-2xl border transition-all duration-300 shrink-0 w-64 lg:w-full ${
                  activeMaterial === idx
                    ? "bg-[#11131c]/80 border-gold-500/30 shadow-lg pl-8"
                    : "bg-[#0b0c10]/50 border-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.01]/30"
                }`}
              >
                <span className="font-mono text-[8px] text-gold-500 uppercase block mb-1">{mat.origin}</span>
                <span className="font-serif text-base lg:text-lg block truncate">{mat.name}</span>
              </button>
            ))}
          </div>

          {/* Active Material Detailed Showcase */}
          <div className="lg:col-span-8 bg-[#0f1118]/80 border border-white/[0.05] rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center" id="active-material-showcase-box">
            <div className="w-full md:w-2/5 aspect-square rounded-2xl overflow-hidden relative border border-white/[0.08]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeMaterial}
                  src={materials[activeMaterial].image}
                  alt={materials[activeMaterial].name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>

            <div className="md:w-3/5 space-y-6">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-gold-400 uppercase tracking-widest">{materials[activeMaterial].origin}</span>
                <h3 className="font-serif text-2xl lg:text-3xl text-white font-light">{materials[activeMaterial].name}</h3>
              </div>

              <p className="text-gray-300 font-sans font-light text-xs leading-relaxed">
                {materials[activeMaterial].desc}
              </p>

              <div className="border-t border-white/[0.05] pt-4 space-y-3 font-sans text-[11px]">
                <div className="flex items-start">
                  <span className="font-mono text-gold-500 uppercase w-28 shrink-0">HARVEST RANGE:</span>
                  <span className="text-gray-300">{materials[activeMaterial].harvest}</span>
                </div>
                <div className="flex items-start">
                  <span className="font-mono text-gold-500 uppercase w-28 shrink-0">EXTRACTION STEP:</span>
                  <span className="text-gray-300">{materials[activeMaterial].cycle}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Alchemy of Creation */}
      <section className="space-y-12" id="alchemy-timeline-section">
        <div className="text-center space-y-2">
          <span className="font-mono text-[9px] text-gold-500 uppercase tracking-widest block font-bold">MANUFACTURING TIMELINE</span>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-light">The Alchemy of Creation</h2>
          <div className="w-16 h-[1px] bg-gold-500/30 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6" id="alchemy-timeline-cards">
          {alchemySteps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.title}
                id={`alchemy-step-card-${idx}`}
                className="bg-[#0f1118]/50 border border-white/[0.04] p-8 rounded-3xl space-y-6 hover:border-gold-500/20 transition-all duration-300 group relative flex flex-col justify-between"
              >
                <div className="absolute top-4 right-6 font-mono text-6xl text-white/[0.01] font-black uppercase pointer-events-none group-hover:text-gold-500/[0.02] transition-colors">
                  0{idx + 1}
                </div>

                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="font-serif text-xl text-white tracking-wide">{step.title}</h3>
                  <p className="text-gray-400 font-sans font-light text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.05] flex items-center space-x-2 text-[10px] font-mono">
                  <span className="text-gold-500">CYCLE SPAN:</span>
                  <span className="text-gray-300">{step.duration}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Scent Newsletter Subscription Form */}
      <section className="bg-gradient-to-b from-[#11131c] via-[#0c0d12] to-[#07080b] border border-white/[0.06] rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto space-y-8 relative" id="newsletter-subscription-box">
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        
        <Mail className="w-8 h-8 text-gold-400 mx-auto" />
        
        <div className="space-y-3">
          <h2 className="font-serif text-3xl md:text-5xl text-white font-light">Enlist in the Atelier Archives</h2>
          <p className="text-gray-400 font-sans font-light text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            Registered patrons receive prioritized allocations for extremely raw seasonal pressings, privately 
            reserved vintages, and invitations to private olfactory events in Grasse.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSubscribed ? (
            <motion.form
              onSubmit={handleSubscribe}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-4"
              id="newsletter-submission-form"
            >
              <div className="w-full relative">
                <input
                  type="email"
                  id="newsletter-email-input"
                  placeholder="Enter your email address"
                  value={emailSub}
                  onChange={(e) => setEmailSub(e.target.value)}
                  className="w-full bg-[#0a0b0e] border border-white/[0.1] focus:border-gold-500/50 rounded-full px-5 py-3.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                  required
                />
              </div>
              <button
                type="submit"
                id="newsletter-submit-btn"
                className="w-full sm:w-auto shrink-0 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black py-3.5 px-8 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer"
              >
                Enroll
              </button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center space-y-3 text-center pt-4"
              id="newsletter-success-box"
            >
              <CheckCircle2 className="w-10 h-10 text-gold-400 animate-bounce" />
              <h3 className="font-serif text-lg text-white">Enrollment Authenticated</h3>
              <p className="text-gray-400 font-sans text-xs">
                A pristine registry verification has been transmitted to <span className="text-gold-300 font-mono font-medium">{emailSub}</span>.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {errorSub && (
          <p className="text-red-400 font-mono text-[10px] uppercase tracking-wide mt-2">{errorSub}</p>
        )}
      </section>
    </div>
  );
}
