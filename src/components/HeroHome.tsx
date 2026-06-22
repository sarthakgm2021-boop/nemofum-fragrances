import React, { useState } from "react";
import { ArrowRight, Sparkles, Feather, CircleDot, Play, ExternalLink, Compass } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeroHomeProps {
  onExploreCollection: () => void;
  onOpenCurator: () => void;
}

export default function HeroHome({ onExploreCollection, onOpenCurator }: HeroHomeProps) {
  const [selectedNote, setSelectedNote] = useState<number>(0);
  const [isPlayingTeaser, setIsPlayingTeaser] = useState(false);

  const newArrivals = [
    {
      id: "aubedoree",
      name: "L'Aube Dorée",
      family: "Solar Floral Aromatic",
      price: "€240",
      volume: "100ml",
      tag: "Summer Edition",
      desc: "Capturing the fleeting warmth of a Provencal sunrise. Luminous, spicy winter bergamot dissolves into an opulent heart of morning jasmine, grounded by rich ambergris.",
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=600&auto=format&fit=crop",
      top: "Winter Bergamot, Pink Pepper, Neroli",
      heart: "Morning Jasmine Grandiflorum, Orange Blossom",
      base: "Golden Ambergris, White Musk, Solar Accord"
    },
    {
      id: "nuanceblanche",
      name: "Nuance Blanche",
      family: "Powdery Aldehydic Musk",
      price: "€220",
      volume: "100ml",
      tag: "Pure Minimalist",
      desc: "A sheer, textured second skin. Crystallized aldehydes mingle with elegant velvet iris, before settling into a warm, powdery cream of comforting cashmere wood.",
      image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=600&auto=format&fit=crop",
      top: "White Aldehydes, Saffron, Bergamot",
      heart: "Iris Butter, Damask Rose, Lily of the Valley",
      base: "Cashmere Wood, Tonka Infusion, Powdery Musk"
    }
  ];

  const classicNotes = [
    {
      name: "Oud Wood",
      origin: "Assam, India",
      desc: "Often referred to as 'liquid gold', our aged Oud Wood features a deep, resinous complex of smoked leather, dark honey, and ancient forest soils.",
      feeling: "Regal, mysterious, and deeply grounding."
    },
    {
      name: "Bulgarian Rose",
      origin: "Kazanlak Valley",
      desc: "Hand-picked at dawn before the dew evaporates, this organic hydrosol offers a sparkling, velvety floral scent with sweet hints of wild honey and spice.",
      feeling: "Romantic, intense, and eternally classic."
    },
    {
      name: "Bergamot",
      origin: "Calabria, Italy",
      desc: "Our winter bergamot is cold-pressed to retain its crisp peel aroma. It yields an incredibly complex citrus note—sparkling yet herbaceous.",
      feeling: "Invigorating, bright, and crystalline."
    },
    {
      name: "Patchouli",
      origin: "Sumatra, Indonesia",
      desc: "Double-distilled and aged in oak barrels, our patchouli exhibits deep earthy tones without harsh dampness, developing sweet cocoa facets.",
      feeling: "Bohemian, sensual, and lingering."
    },
    {
      name: "Cedarwood",
      origin: "Atlas Mountains",
      desc: "Steam-distilled aged wood yielding dry, camphoraceous, clean timber tones. It anchors perfumes with an architectural wood backbone.",
      feeling: "Dry, elegant, and sophisticated."
    },
    {
      name: "Provence Lavender",
      origin: "Valensole Plateau",
      desc: "Premium Lavandula Angustifolia, releasing a sweet-herbaceous, slightly wood-balsamic fragrance representing clean comfort.",
      feeling: "Pristine, medicinal-calm, and fresh."
    }
  ];

  return (
    <div className="space-y-24 pb-20 overflow-hidden" id="homepage-container">
      {/* Editorial Hero Section */}
      <section className="relative w-full h-[90vh] bg-black flex items-center justify-center px-6 md:px-12" id="hero-banner-section">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2000&auto=format&fit=crop"
            alt="Lavender fields or Grasse landscape"
            className="w-full h-full object-cover opacity-35 filter grayscale contrast-125 brightness-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-black" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0b0c10] to-transparent" />
        </div>

        <div className="relative z-10 text-center max-w-4xl space-y-8 px-4" id="hero-text-and-cta">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center space-x-2 text-gold-400 text-xs tracking-[0.3em] uppercase font-mono"
          >
            <Compass className="w-4 h-4 text-gold-500 animate-spin-slow" />
            <span>EXPLICITLY CRAFTED FOR SENSORY MAJESTY</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-serif text-5xl md:text-8xl tracking-tight text-white font-light leading-none"
          >
            The Art of <br />
            <span className="font-serif italic font-light text-gold-100">Grasse</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-gray-300 font-sans font-light text-sm md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Born in the cradle of high perfumerie—where legendary microclimates, hand-cut 
            blooms, and multigenerational alchemy converge into liquid poetry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              id="hero-explore-collection-btn"
              onClick={onExploreCollection}
              className="w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold uppercase tracking-wider text-xs rounded-full shadow-xl hover:shadow-gold-500/20 hover:scale-105 transition-all duration-300"
            >
              <span>Explore The Star Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-curator-ai-btn"
              onClick={onOpenCurator}
              className="w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-4 bg-[#141620] hover:bg-[#1c1e2c] border border-white/[0.08] hover:border-gold-500/50 text-white font-semibold uppercase tracking-wider text-xs rounded-full transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 text-gold-500 animate-pulse" />
              <span>Bespoke Scent Finder</span>
            </button>
          </motion.div>
        </div>

        {/* Floating coordinates indicator */}
        <div className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-end text-right font-mono text-[10px] text-gray-500 tracking-widest gap-1">
          <span>COORDINATES: LA PROVENCE</span>
          <span className="text-gold-500">43.6589° N, 6.9265° E</span>
        </div>
      </section>

      {/* Brand Statement - The Invisible Thread */}
      <section className="max-w-4xl mx-auto text-center px-6 md:px-12 py-12" id="brand-statement-section">
        <Feather className="w-6 h-6 text-gold-500/60 mx-auto mb-6" />
        <h2 className="font-serif italic text-2xl md:text-4xl text-gold-100 font-light leading-relaxed">
          &ldquo;Crafting the invisible thread that links memory, sensory alchemy, 
          and your deepest identity.&rdquo;
        </h2>
        <div className="w-24 h-[1px] bg-gold-500/40 mx-auto mt-8" />
        <p className="font-mono text-[9px] text-gold-600/80 uppercase tracking-[0.3em] mt-3">MAISON STATEMENT</p>
      </section>

      {/* Bento Showcase - New Arrivals */}
      <section className="max-w-7xl mx-auto px-6 md:px-12" id="new-arrivals-section">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12">
          <div className="space-y-2">
            <span className="font-mono text-[10px] text-gold-500 uppercase tracking-widest block">THE HAUTE PARFUMS</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light">Great Arrivals</h2>
          </div>
          <p className="text-gray-400 font-sans font-light text-xs md:text-sm max-w-md mt-4 md:mt-0 leading-relaxed">
            Unveiled for the summer seasons, these limited blends reflect rare harvests and 
            modern olfactory interpretations.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="new-arrivals-bento-grid">
          {newArrivals.map((prod, index) => (
            <div
              key={prod.id}
              id={`bento-product-card-${prod.id}`}
              className="group relative rounded-3xl bg-gradient-to-b from-[#11131c] to-[#0c0d12] border border-white/[0.05] p-6 md:p-8 flex flex-col md:flex-row gap-8 hover:border-gold-500/30 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Product Image */}
              <div className="w-full md:w-1/2 aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden bg-black shrink-0 relative">
                <img 
                  src={prod.image} 
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 py-1 px-3 bg-black/70 backdrop-blur-md rounded-full border border-gold-500/20">
                  <span className="font-mono text-[9px] text-gold-400 uppercase tracking-wider">{prod.tag}</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col justify-between space-y-6 relative z-10 w-full">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-2xl lg:text-3xl text-white font-light group-hover:text-gold-300 transition-colors">
                        {prod.name}
                      </h3>
                      <p className="font-sans text-xs text-gold-500 mt-1 uppercase tracking-wider">{prod.family}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-serif text-white block">{prod.price}</span>
                      <span className="text-[10px] font-mono text-gray-400">{prod.volume}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 font-sans font-light text-xs leading-relaxed">
                    {prod.desc}
                  </p>
                </div>

                {/* Scent note stack */}
                <div className="pt-4 border-t border-white/[0.05] space-y-3">
                  <div className="flex items-center space-x-2 text-[10px]">
                    <span className="font-mono text-gold-400 uppercase w-14 shrink-0">TOP</span>
                    <span className="text-gray-300 truncate">{prod.top}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[10px]">
                    <span className="font-mono text-gold-400 uppercase w-14 shrink-0">HEART</span>
                    <span className="text-gray-300 truncate">{prod.heart}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[10px]">
                    <span className="font-mono text-gold-400 uppercase w-14 shrink-0">BASE</span>
                    <span className="text-gray-300 truncate">{prod.base}</span>
                  </div>
                </div>

                <button
                  onClick={onOpenCurator}
                  id={`match-scent-btn-${prod.id}`}
                  className="w-full flex items-center justify-between text-left text-[11px] font-semibold uppercase tracking-widest text-gold-400 group-hover:text-gold-300 hover:underline pt-2 border-t border-white/[0.02]"
                >
                  <span>Verify Scent Compatibility</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Immersive Videoscopic teaser backdrop */}
      <section className="relative h-[60vh] flex items-center justify-center bg-black overflow-hidden" id="cinematic-teaser-section">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop"
            alt="Gold swirling liquids"
            className="w-full h-full object-cover opacity-20 filter hue-rotate-15 contrast-125 saturate-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c10] via-transparent to-[#0b0c10]" />
        </div>

        <div className="relative z-10 text-center max-w-2xl px-6 space-y-6">
          <CircleDot className="w-8 h-8 text-gold-500 animate-pulse mx-auto opacity-70" />
          <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide italic">
            The Alchemy of Light
          </h2>
          <p className="text-gray-400 font-sans font-light text-sm max-w-md mx-auto leading-relaxed">
            Witness how the elusive, invisible scent compounds are meticulously harvested, aged, and bottled. 
            A short artistic rendering from inside our distillation laboratory.
          </p>

          <button
            id="watch-teaser-btn"
            onClick={() => setIsPlayingTeaser(!isPlayingTeaser)}
            className="mx-auto flex items-center space-x-3 bg-gradient-to-r from-gold-600/20 to-gold-400/20 border border-gold-400/50 hover:border-gold-300 text-gold-300 rounded-full py-3.5 px-8 text-xs font-semibold uppercase tracking-wider transition-all duration-300"
          >
            <Play className="w-4 h-4 fill-gold-400 stroke-none" />
            <span>{isPlayingTeaser ? "Pause Cinematic Render" : "Watch Alchemy Trailer"}</span>
          </button>

          {isPlayingTeaser && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6"
              id="teaser-playback-overlay"
            >
              <div className="w-full max-w-4xl aspect-video rounded-2xl bg-[#0c0d12] border border-white/[0.1] relative flex flex-col items-center justify-center p-12 text-center space-y-6">
                <button 
                  onClick={() => setIsPlayingTeaser(false)}
                  className="absolute top-6 right-6 text-gray-500 hover:text-white uppercase font-mono text-xs tracking-widest cursor-pointer"
                >
                  [ CLOSE PLAYBACK ]
                </button>
                <Compass className="w-16 h-16 text-gold-500/80 animate-spin-slow mb-4" />
                <h3 className="font-serif text-2xl text-white">Cinematic Render Loading</h3>
                <p className="text-gray-400 font-sans text-xs max-w-md">
                  Initializing sensory spatial soundscape and video frame buffers for Grasse Laboratory distillery.
                </p>
                <div className="w-48 h-[2px] bg-white/[0.08] relative rounded-full overflow-hidden">
                  <div className="absolute inset-y-0 left-0 bg-gold-400 w-2/3 animate-pulse rounded-full" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Classic / Signature Notes Carousel */}
      <section className="max-w-7xl mx-auto px-6 md:px-12" id="signature-notes-section">
        <div className="text-center space-y-3 mb-16">
          <span className="font-mono text-[9px] text-gold-500 uppercase tracking-[0.3em]">PRIMARY RAW INGREDIENTS</span>
          <h2 className="font-serif text-4xl text-white font-light">Signature Notes</h2>
          <div className="w-16 h-[1px] bg-gold-600/50 mx-auto mt-4" />
        </div>

        {/* Note Switcher Panel */}
        <div className="bg-[#0f1118]/60 border border-white/[0.04] rounded-3xl p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="signature-notes-switcher-panel">
          {/* Notes Selection List */}
          <div className="lg:col-span-5 space-y-3" id="classic-notes-list">
            {classicNotes.map((note, index) => (
              <button
                key={note.name}
                id={`note-selector-btn-${index}`}
                onClick={() => setSelectedNote(index)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                  selectedNote === index
                    ? "bg-gradient-to-r from-gold-500/10 to-transparent border-gold-500/40 pl-6"
                    : "bg-white/[0.01] border-transparent hover:bg-white/[0.03] text-gray-400 hover:text-white"
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest block mb-0.5">{note.origin}</span>
                  <span className="font-serif text-lg tracking-wide">{note.name}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${selectedNote === index ? "bg-gold-500 animate-ping" : "bg-white/10"}`} />
              </button>
            ))}
          </div>

          {/* Note Info Visualizer Display */}
          <div className="lg:col-span-7 bg-[#141620] border border-white/[0.05] p-8 md:p-10 rounded-2xl h-80 flex flex-col justify-between relative" id="note-details-viewer">
            <div className="absolute top-4 right-6 font-mono text-[81px] leading-none text-white/[0.02] font-black uppercase pointer-events-none">
              NOTE
            </div>
            
            <div className="space-y-6">
              <span className="font-mono text-[10px] text-gold-500 tracking-widest uppercase">
                ORIGIN: {classicNotes[selectedNote].origin}
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide">
                {classicNotes[selectedNote].name}
              </h3>
              <p className="text-gray-300 font-sans font-light text-sm leading-relaxed max-w-xl">
                {classicNotes[selectedNote].desc}
              </p>
            </div>

            <div className="pt-6 border-t border-white/[0.05] flex items-center space-x-3 text-xs italic text-gray-400">
              <span className="text-gold-500 font-semibold uppercase not-italic font-mono tracking-wider">OLFACTORY FEELING:</span>
              <span>{classicNotes[selectedNote].feeling}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Navigation Teaser to Collection */}
      <section className="max-w-4xl mx-auto px-6 text-center py-12 border-t border-white/[0.05]" id="star-collection-teaser-section">
        <h2 className="font-serif text-xl md:text-2xl text-white font-light tracking-widest uppercase">The Star Collection Pending Discovery</h2>
        <p className="text-gray-400 text-xs md:text-sm font-sans font-light mt-3 max-w-lg mx-auto">
          Explore our most coveted limited-edition extraits de parfum, bottled in black crystal flacons.
        </p>
        <button
          id="teaser-goto-collection-btn"
          onClick={onExploreCollection}
          className="mt-6 flex items-center space-x-2 text-gold-400 hover:text-gold-300 text-xs uppercase font-semibold tracking-widest mx-auto transition-colors"
        >
          <span>Discover Collection Galeries</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>
    </div>
  );
}
