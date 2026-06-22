import React from "react";
import { Sparkles, Compass, MapPin, Award, BookOpen } from "lucide-react";
import { motion } from "motion/react";

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCurator: () => void;
}

export default function Navigation({ activeTab, setActiveTab, onOpenCurator }: NavigationProps) {
  const navItems = [
    { id: "home", label: "Art of Grasse", icon: Compass },
    { id: "collection", label: "The Star Collection", icon: Award },
    { id: "story", label: "Our Story", icon: BookOpen },
    { id: "ateliers", label: "Boutiques & Ateliers", icon: MapPin },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#0c0d12]/80 backdrop-blur-md px-6 md:px-12 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          className="flex flex-col items-center md:items-start cursor-pointer group"
          onClick={() => setActiveTab("home")}
          id="brand-logo-container"
        >
          <span className="font-serif text-2xl tracking-[0.25em] text-white uppercase font-light transition-colors group-hover:text-gold-400">
            NEMOFUM
          </span>
          <span className="font-sans text-[8px] tracking-[0.4em] text-gold-500 font-medium uppercase mt-0.5">
            HAUTE PARFUMERIE · GRASSE
          </span>
        </div>

        {/* Traditional Center Nav */}
        <nav className="flex items-center space-x-1 lg:space-x-4 overflow-x-auto max-w-full pb-1 md:pb-0" id="main-navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-gold-600 to-gold-500 text-black shadow-lg shadow-gold-500/10 scale-105"
                    : "text-gray-400 hover:text-white hover:bg-white/[0.03]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center space-x-4 shrink-0" id="header-right-controls">
          <button
            id="curator-toggle-btn"
            onClick={onOpenCurator}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#1b1c24] to-[#13141a] border border-gold-500/30 hover:border-gold-400 text-gold-400 hover:text-gold-300 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md group"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-500 animate-pulse group-hover:scale-125 transition-transform" />
            <span>Curator AI</span>
          </button>
          
          <div className="hidden lg:flex items-center space-x-2 border-l border-white/[0.1] pl-4 text-[10px] font-mono text-gray-500">
            <span>FR</span>
            <span className="text-white">EN</span>
            <span className="text-gold-500">EUR (€)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
