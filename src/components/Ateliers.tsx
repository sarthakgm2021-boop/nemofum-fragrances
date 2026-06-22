import React, { useState, useEffect, useRef } from "react";
import { MapPin, Clock, Calendar, Check, Send, Sparkles, Phone, Compass, Users } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Appointment } from "../types";

export default function Ateliers() {
  const [selectedAtelier, setSelectedAtelier] = useState<string>("Grasse");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    atelier: "Atelier de Grasse, France",
    date: "",
    time: "",
    pax: 1,
    notes: ""
  });
  const [appointmentsList, setAppointmentsList] = useState<Appointment[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState<Appointment | null>(null);
  const [formError, setFormError] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 600, height: 400 });

  const ateliers = [
    {
      id: "Grasse",
      name: "Atelier de Grasse, France",
      address: "14 Boulevard Fragonard, 06130 Grasse, France",
      phone: "+33 4 93 36 44 55",
      hours: "Mon – Sat: 10:00 – 18:00",
      description: "Our historical birthplace. Overlooking lavender valley, this stone atelier houses our primary aging barrels and botanical greenhouse.",
      lat: 43.6589,
      lng: 6.9265,
      canvasX: 0.4, // Normalized relative coordinates inside custom map (0 to 1)
      canvasY: 0.5
    },
    {
      id: "Paris",
      name: "Boutique Place Vendôme, Paris",
      address: "21 Place Vendôme, 75001 Paris, France",
      phone: "+33 1 42 60 33 22",
      hours: "Mon – Sat: 10:00 – 19:30",
      description: "An elegant, velvet-lined modern salon offering restricted custom blends and private sensory evaluation salons.",
      lat: 48.8675,
      lng: 2.3294,
      canvasX: 0.35,
      canvasY: 0.35
    },
    {
      id: "NewYork",
      name: "Madison Avenue Salon, New York",
      address: "654 Madison Ave, New York, NY 10021, USA",
      phone: "+1 212 555 0192",
      hours: "Mon – Sat: 11:00 – 19:00",
      description: "A state-of-the-art sensory sanctuary located in midtown Manhattan. Houses our latest digital scent diagnostics terminal.",
      lat: 40.7656,
      lng: -73.9712,
      canvasX: 0.15,
      canvasY: 0.45
    }
  ];

  // Fetch verified slots under this server session
  const fetchAppointments = async () => {
    try {
      const res = await fetch("/api/bookings");
      if (res.ok) {
        const data = await res.json();
        setAppointmentsList(data);
      }
    } catch (e) {
      console.error("Error fetching allocations:", e);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Set up ResizeObserver to scale the custom canvas map dynamically
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        // Keep standard custom ratio for map
        const targetWidth = Math.max(width, 320);
        const targetHeight = Math.min(targetWidth * 0.55, 450);
        setCanvasSize({ width: targetWidth, height: targetHeight });
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Redraw custom canvas olfactory network map upon resizing / focus changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvasSize;
    ctx.clearRect(0, 0, width, height);

    // Draw ambient star fields background
    ctx.fillStyle = "#0c0d12";
    ctx.fillRect(0, 0, width, height);

    // Draw stylized ancient geometric gridlines
    ctx.strokeStyle = "rgba(193, 156, 83, 0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i < width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let j = 0; j < height; j += 40) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(width, j);
      ctx.stroke();
    }

    // Draw concentric global scent ring arcs
    ctx.strokeStyle = "rgba(193, 156, 83, 0.08)";
    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.55, height * 0.4, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.55, height * 0.7, 0, Math.PI * 2);
    ctx.stroke();

    // Map pixel coordinates
    const mapCoordinates = ateliers.map(a => ({
      ...a,
      px: a.canvasX * width,
      py: a.canvasY * height
    }));

    // Draw connection glowing dotted trackways (London, Paris, Grasses, NY)
    ctx.strokeStyle = "rgba(193, 156, 83, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 6]);

    ctx.beginPath();
    // Connect NY to Paris
    ctx.moveTo(mapCoordinates[2].px, mapCoordinates[2].py);
    ctx.bezierCurveTo(
      (mapCoordinates[2].px + mapCoordinates[1].px) / 2,
      mapCoordinates[2].py - 60,
      (mapCoordinates[2].px + mapCoordinates[1].px) / 2,
      mapCoordinates[1].py - 60,
      mapCoordinates[1].px, mapCoordinates[1].py
    );
    // Connect Paris to Grasse
    ctx.lineTo(mapCoordinates[0].px, mapCoordinates[0].py);
    ctx.stroke();
    ctx.setLineDash([]); // Reset line dash

    // Draw boutique vertices / glowing stars
    mapCoordinates.forEach(point => {
      const isSelected = selectedAtelier === point.id;

      // Outer glow pulse
      ctx.fillStyle = isSelected ? "rgba(193, 156, 83, 0.2)" : "rgba(255, 255, 255, 0.05)";
      ctx.beginPath();
      ctx.arc(point.px, point.py, isSelected ? 18 : 10, 0, Math.PI * 2);
      ctx.fill();

      // Middle gold ring
      ctx.strokeStyle = isSelected ? "#c19c53" : "rgba(255, 255, 255, 0.3)";
      ctx.lineWidth = isSelected ? 2 : 1;
      ctx.beginPath();
      ctx.arc(point.px, point.py, isSelected ? 8 : 5, 0, Math.PI * 2);
      ctx.stroke();

      // Core white vertex
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(point.px, point.py, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Text label details
      ctx.fillStyle = isSelected ? "#dfcb9a" : "rgba(255, 255, 255, 0.5)";
      ctx.font = isSelected ? "bold 10px var(--font-mono)" : "9px var(--font-mono)";
      
      const textOffsetY = point.id === "NewYork" ? 22 : -14;
      ctx.textAlign = point.id === "NewYork" ? "left" : "center";
      
      ctx.fillText(point.id.toUpperCase() + (isSelected ? " [ACTIVE]" : ""), point.px, point.py + textOffsetY);
    });

  }, [canvasSize, selectedAtelier]);

  const activeAtelierInfo = ateliers.find(a => a.id === selectedAtelier) || ateliers[0];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date || !formData.time) {
      setFormError("All mandatory appointment registry fields must be completed.");
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        const result = await res.json();
        setSuccessBooking(result.appointment);
        fetchAppointments(); // Update list shown below
        // Clean partial input
        setFormData({
          name: "",
          email: "",
          atelier: activeAtelierInfo.name,
          date: "",
          time: "",
          pax: 1,
          notes: ""
        });
      } else {
        const errData = await res.json();
        setFormError(errData.error || "Failed to make a reservation.");
      }
    } catch (err) {
      setFormError("Communication failure to salon database. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16" id="ateliers-page-container">
      {/* Page Title */}
      <div className="text-center space-y-3 max-w-xl mx-auto">
        <span className="font-mono text-[9px] text-gold-500 uppercase tracking-[0.3em] block">LOCATIONS & SALONS</span>
        <h1 className="font-serif text-4xl md:text-6xl text-white font-light tracking-wide">
          Our Boutiques
        </h1>
        <p className="text-gray-400 font-sans font-light text-xs md:text-sm">
          Immerse yourself in our dedicated physical spaces designed for bespoke olfactory creations.
        </p>
        <div className="w-16 h-[1px] bg-gold-500/50 mx-auto mt-4" />
      </div>

      {/* Grid: Interactive Canvas Map on Left, Salon List on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="ateliers-interactive-layout-sections">
        
        {/* Canvas Web-Map Area (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4" id="network-map-area">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-gold-500 tracking-wider uppercase flex items-center space-x-2">
              <Compass className="w-3.5 h-3.5 text-gold-500 animate-spin-slow" />
              <span>THE GLOBAL OLFACTORY NETWORK</span>
            </span>
            <div className="flex space-x-1.5">
              {ateliers.map(a => (
                <button
                  key={a.id}
                  id={`map-select-tab-${a.id}`}
                  onClick={() => {
                    setSelectedAtelier(a.id);
                    setFormData(prev => ({ ...prev, atelier: a.name }));
                  }}
                  className={`px-3 py-1 text-[9px] font-mono uppercase bg-white/[0.02] border rounded cursor-pointer transition-colors ${
                    selectedAtelier === a.id
                      ? "border-gold-500 text-gold-400 font-semibold"
                      : "border-transparent text-gray-500 hover:text-white"
                  }`}
                >
                  {a.id}
                </button>
              ))}
            </div>
          </div>

          <div 
            ref={containerRef} 
            className="w-full relative rounded-3xl overflow-hidden bg-black border border-white/[0.06] shadow-2xl h-[300px] md:h-[400px]"
            id="canvas-box-container"
          >
            <canvas
              ref={canvasRef}
              width={canvasSize.width}
              height={canvasSize.height}
              className="w-full h-full block cursor-pointer select-none"
              id="global-olfactory-canvas"
            />
          </div>
        </div>

        {/* Selected Boutique Details Box (5 cols) */}
        <div className="lg:col-span-5 bg-[#0f1118]/80 border border-white/[0.05] p-8 rounded-3xl flex flex-col justify-between" id="active-boutique-details-view">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-[9px] text-gold-400 tracking-widest uppercase">FLAGSHIP OUTPOST</span>
              <h2 className="font-serif text-2xl md:text-3xl text-white font-light tracking-wide">{activeAtelierInfo.name}</h2>
            </div>

            <p className="text-gray-300 font-sans font-light text-xs leading-relaxed">
              {activeAtelierInfo.description}
            </p>

            <div className="space-y-3.5 pt-4 text-xs font-sans text-gray-300 border-t border-white/[0.04]">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span>{activeAtelierInfo.address}</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <span>{activeAtelierInfo.phone}</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-gold-500 shrink-0" />
                <span>{activeAtelierInfo.hours}</span>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.04] mt-6 bg-gradient-to-r from-gold-500/[0.01] to-transparent p-4 rounded-xl flex items-center justify-between text-[11px] font-mono text-gray-400">
            <span>SECTIONS DETAILED IN EUROPE</span>
            <span className="text-gold-500 font-semibold">{activeAtelierInfo.lat.toFixed(4)}° N</span>
          </div>
        </div>
      </div>

      {/* Grid: Booking form and verified list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-8 border-t border-white/[0.05]" id="booking-and-verified-list-sections">
        
        {/* Booking Form (7 cols) */}
        <div className="lg:col-span-7 bg-[#11131c]/60 border border-white/[0.06] p-8 md:p-10 rounded-3xl space-y-8" id="booking-inputs-block">
          <div className="space-y-2">
            <span className="font-mono text-[9px] text-gold-500 uppercase tracking-widest font-bold block">RESERVATIONS SALON</span>
            <h2 className="font-serif text-2xl md:text-3xl text-white font-light">Book Olfactory Consultation</h2>
            <p className="text-gray-400 font-sans font-light text-xs">
              Reserve your 90-minute private workshop where our perfume sommelier details raw extracts and crafts a 
              custom formulation.
            </p>
          </div>

          <form onSubmit={handleBookingSubmit} className="space-y-5" id="appointment-consultation-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-gold-500 uppercase tracking-wider block">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Charlotte Dubois"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-[#0a0b0e] border border-white/[0.1] focus:border-gold-500/50 rounded-lg px-4 py-3 text-xs text-white focus:outline-none transition-all placeholder-gray-600"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-gold-500 uppercase tracking-wider block">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. charlotte@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-[#0a0b0e] border border-white/[0.1] focus:border-gold-500/50 rounded-lg px-4 py-3 text-xs text-white focus:outline-none transition-all placeholder-gray-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-gold-500 uppercase tracking-wider block">Select Atelier *</label>
                <select
                  value={formData.atelier}
                  onChange={(e) => setFormData(prev => ({ ...prev, atelier: e.target.value }))}
                  className="w-full bg-[#0a0b0e] border border-white/[0.1] focus:border-gold-500/50 rounded-lg px-4 py-3 text-xs text-white focus:outline-none transition-all cursor-pointer"
                >
                  {ateliers.map(a => (
                    <option key={a.id} value={a.name}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[9px] text-gold-500 uppercase tracking-wider block">Guests (Pax) *</label>
                <div className="flex items-center space-x-2 bg-[#0a0b0e] border border-white/[0.1] rounded-lg px-3">
                  <Users className="w-4 h-4 text-gray-500 shrink-0" />
                  <input
                    type="number"
                    min="1"
                    max="6"
                    required
                    value={formData.pax}
                    onChange={(e) => setFormData(prev => ({ ...prev, pax: Number(e.target.value) || 1 }))}
                    className="w-full bg-transparent border-none py-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-gold-500 uppercase tracking-wider block">Workshop Date *</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full bg-[#0a0b0e] border border-white/[0.1] focus:border-gold-500/50 rounded-lg px-4 py-3 text-xs text-white focus:outline-none transition-all cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[9px] text-gold-500 uppercase tracking-wider block">Hour Slot *</label>
                <select
                  required
                  value={formData.time}
                  onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                  className="w-full bg-[#0a0b0e] border border-white/[0.1] focus:border-gold-500/50 rounded-lg px-4 py-3 text-xs text-white focus:outline-none transition-all cursor-pointer"
                >
                  <option value="">Choose Time</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="18:00">06:00 PM</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[9px] text-gold-500 uppercase tracking-wider block">Custom Sensory Demands (Optional)</label>
              <textarea
                rows={3}
                placeholder="Mention scent preferences, wood vs florals, details about notes, etc..."
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                className="w-full bg-[#0a0b0e] border border-white/[0.1] focus:border-gold-500/50 rounded-lg px-4 py-3 text-xs text-white focus:outline-none transition-all placeholder-gray-600 resize-none"
              />
            </div>

            {formError && (
              <p className="text-red-400 font-mono text-[10px] uppercase tracking-wide">{formError}</p>
            )}

            <button
              type="submit"
              id="submit-consultation-btn"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-400 disabled:opacity-40 text-black text-xs font-semibold uppercase tracking-wider rounded-full shadow-lg hover:scale-101 hover:shadow-gold-500/2 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Regulating Registry...</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Booking reservation</span>
                </>
              )}
            </button>
          </form>

          {/* Success Dialog overlay */}
          <AnimatePresence>
            {successBooking && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                id="booking-success-popup"
                className="p-6 bg-gradient-to-r from-[#171f1a] to-[#0c0d12] border border-emerald-500/30 rounded-2xl space-y-4"
              >
                <div className="flex items-center space-x-3 text-emerald-400">
                  <Check className="w-5 h-5 bg-emerald-500/20 rounded-full p-0.5 shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-widest font-bold">Slot Allocation Confirmed</span>
                </div>
                <div className="space-y-1 text-xs">
                  <p className="text-white">Registered Guest: <span className="text-gold-300 font-bold">{successBooking.name}</span></p>
                  <p className="text-gray-300">Location: {successBooking.atelier}</p>
                  <p className="text-gray-300">Allocated schedule: <span className="text-white font-mono">{successBooking.date} @ {successBooking.time}</span> ({successBooking.pax} Guests)</p>
                  {successBooking.notes && <p className="text-gray-400 mt-2 italic">Notes registered: &ldquo;{successBooking.notes}&rdquo;</p>}
                </div>
                <button
                  onClick={() => setSuccessBooking(null)}
                  className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded text-[10px] font-mono uppercase tracking-wider cursor-pointer"
                >
                  Dismiss
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Existing allocations display (5 cols) */}
        <div className="lg:col-span-5 bg-[#0c0d12]/60 border border-white/[0.04] p-8 rounded-3xl space-y-6" id="verified-allocations-block">
          <div className="space-y-1">
            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block">SLOT VERIFIED LIST</span>
            <h2 className="font-serif text-xl text-white font-light">Boutique Allocations ({appointmentsList.length})</h2>
          </div>

          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2" id="verified-bookings-stack">
            {appointmentsList.length === 0 ? (
              <p className="text-gray-500 font-serif italic text-xs">Waiting for boutique scheduling confirmations...</p>
            ) : (
              appointmentsList.map((app) => (
                <div
                  key={app.id}
                  className="bg-[#12141d]/40 border border-white/[0.03] hover:border-gold-500/10 p-5 rounded-2xl space-y-3 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-serif text-sm text-white block">{app.name}</span>
                      <span className="text-[10px] font-mono text-gold-500 uppercase">{app.atelier.split(",")[0]}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-mono text-white block">{app.date}</span>
                      <span className="text-[10px] font-mono text-gray-500 block">{app.time}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[10px] border-t border-white/[0.03] pt-2 text-gray-400">
                    <span>PARTY SIZE: {app.pax} PAX</span>
                    <span className="font-mono text-[8px] text-emerald-400 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full uppercase">VERIFIED</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
