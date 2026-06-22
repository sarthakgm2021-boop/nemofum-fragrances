import React, { useState } from "react";
import Navigation from "./components/Navigation";
import HeroHome from "./components/HeroHome";
import StarCollection from "./components/StarCollection";
import OurStory from "./components/OurStory";
import Ateliers from "./components/Ateliers";
import Curator from "./components/Curator";
import { Compass, Mail, ExternalLink, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [curatorIsOpen, setCuratorIsOpen] = useState(false);

  // Quick helper to jump straight into consultations booking
  const handleBookConsultation = () => {
    setActiveTab("ateliers");
    // Scroll down to the booking form dynamically after small tick
    setTimeout(() => {
      const element = document.getElementById("booking-inputs-block");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#07080b] flex flex-col justify-between selection:bg-gold-500 selection:text-black" id="nemofum-luxury-app-root">
      
      {/* Exquisite Top Navigation Bar */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenCurator={() => setCuratorIsOpen(true)} 
      />

      {/* Main Screen Active View Render */}
      <main className="flex-grow z-10" id="main-scent-views-box">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
          >
            {activeTab === "home" && (
              <HeroHome 
                onExploreCollection={() => setActiveTab("collection")} 
                onOpenCurator={() => setCuratorIsOpen(true)} 
              />
            )}
            
            {activeTab === "collection" && (
              <StarCollection 
                onBookConsultation={handleBookConsultation} 
              />
            )}
            
            {activeTab === "story" && (
              <OurStory />
            )}
            
            {activeTab === "ateliers" && (
              <Ateliers />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* AI Curator Modal Overlay */}
      <Curator 
        isOpen={curatorIsOpen} 
        onClose={() => setCuratorIsOpen(false)} 
        onViewCollection={() => setActiveTab("collection")}
      />

      {/* Editorial Luxury Footer */}
      <footer className="border-t border-white/[0.05] bg-[#090a10] px-6 md:px-12 py-12 text-gray-500" id="editorial-house-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Logo Column */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-[0.2em] text-white uppercase font-light">NEMOFUM</span>
              <span className="font-sans text-[7.5px] tracking-[0.35em] text-gold-500 font-medium uppercase mt-0.5">HAUTE PARFUMERIE</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans font-light max-w-xs">
              Meticulously composing memories and raw botanical elements into eternal liquid sillage inside our historic Grasse laboratory.
            </p>
          </div>

          {/* Quick links Column */}
          <div className="space-y-3">
            <span className="font-mono text-[9px] text-white uppercase tracking-widest block font-bold">DIRECTORY ARCHIVES</span>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab("home")} className="hover:text-gold-400 hover:underline cursor-pointer">
                  The Art of Grasse
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("collection")} className="hover:text-gold-400 hover:underline cursor-pointer">
                  Limited Star Collection
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("story")} className="hover:text-gold-400 hover:underline cursor-pointer">
                  Alchemy & Heritage
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("ateliers")} className="hover:text-gold-400 hover:underline cursor-pointer">
                  Flagship Boutiques
                </button>
              </li>
            </ul>
          </div>

          {/* Senses selection column */}
          <div className="space-y-3">
            <span className="font-mono text-[9px] text-white uppercase tracking-widest block font-bold">THE SIGNATURE NOTES</span>
            <ul className="space-y-1.5 text-xs text-gray-400 font-sans font-light">
              <li>Assam Oud Wood / Wild Saffron</li>
              <li>Hand-picked Morning Jasmine de Grasse</li>
              <li>Cold-pressed Calabrian Bergamot</li>
              <li>Sumatran Aged Amber / Rich Patchouli</li>
              <li>Provence Lavandula Angustifolia</li>
            </ul>
          </div>

          {/* Contact and coordinates column */}
          <div className="space-y-3">
            <span className="font-mono text-[9px] text-white uppercase tracking-widest block font-bold">GRASSE LABORATORY HEADQUARTERS</span>
            <p className="text-xs text-gray-400 leading-relaxed font-sans font-light">
              Maison Nemofum Fragrances<br />
              14 Boulevard Fragonard, 06130 Grasse, France
            </p>
            <div className="flex flex-col space-y-1 text-[10px] font-mono mt-2 text-gold-500">
              <span>TEL: +33 4 93 36 44 55</span>
              <span>COORDINATES: 43.6589° N, 6.9265° E</span>
            </div>
          </div>
        </div>

        {/* Footer Sub bar terms and credits */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono">
          <p>© 2026 NEMOFUM FRAGRANCES. ALL ARCHIVE CODES PROTECTED FOR SENSORY SOVEREIGNTY.</p>
          <div className="flex items-center space-x-4">
            <span className="text-gold-500">LUXURY HAUTE CODES INTACT</span>
            <span className="text-white">DEVELOPER REGISTRY VERIFIED</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
