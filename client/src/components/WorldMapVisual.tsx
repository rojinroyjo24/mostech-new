import React, { useState } from "react";
import { motion } from "framer-motion";

interface Hub {
  id: string;
  name: string;
  region: string;
  x: number; // percentage
  y: number; // percentage
  latency: string;
}

const HUBS: Hub[] = [
  { id: "dubai", name: "Dubai HQ", region: "United Arab Emirates", x: 57.5, y: 44.5, latency: "< 5ms" },
  { id: "london", name: "London", region: "Europe Core", x: 45.0, y: 38.5, latency: "82ms" },
  { id: "frankfurt", name: "Frankfurt", region: "Europe Hub", x: 48.0, y: 39.5, latency: "79ms" },
  { id: "newyork", name: "New York", region: "North America East", x: 26.5, y: 44.0, latency: "135ms" },
  { id: "siliconvalley", name: "Silicon Valley", region: "North America West", x: 17.0, y: 46.5, latency: "165ms" },
  { id: "saopaulo", name: "São Paulo", region: "South America", x: 33.0, y: 60.5, latency: "190ms" },
  { id: "singapore", name: "Singapore", region: "Southeast Asia", x: 71.0, y: 50.5, latency: "65ms" },
  { id: "tokyo", name: "Tokyo", region: "East Asia", x: 80.5, y: 44.0, latency: "95ms" },
  { id: "sydney", name: "Sydney", region: "Asia-Pacific", x: 83.5, y: 64.0, latency: "120ms" },
  { id: "johannesburg", name: "Johannesburg", region: "Africa", x: 52.0, y: 61.0, latency: "90ms" },
];

export function WorldMapVisual() {
  const [hoveredHub, setHoveredHub] = useState<Hub | null>(null);

  return (
    <div className="relative w-full rounded-2xl sm:rounded-3xl border border-blue-900/60 bg-[#020b20] overflow-hidden shadow-[0_20px_50px_rgba(0,10,35,0.4)] group">
      {/* High-Resolution Graphic Artwork */}
      <img
        src="/images/global-network-map.jpg"
        alt="Mostech Global Network Infrastructure from Dubai HQ"
        className="w-full h-auto block select-none transition-transform duration-500 group-hover:scale-[1.01]"
        loading="lazy"
      />

      {/* Subtle Interactive Hub Overlay Hit-Targets (Zero Visual Duplication) */}
      <div className="absolute inset-0 pointer-events-auto">
        {HUBS.map((hub) => (
          <div
            key={hub.id}
            onMouseEnter={() => setHoveredHub(hub)}
            onMouseLeave={() => setHoveredHub(null)}
            className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer z-10 flex items-center justify-center"
            style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
          >
            {/* Subtle interactive hover ring */}
            <span className="w-4 h-4 rounded-full border border-cyan-400/0 hover:border-cyan-400/80 hover:bg-cyan-400/20 transition-all" />
          </div>
        ))}

        {/* Hover Telemetry Tooltip */}
        {hoveredHub && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="absolute z-30 pointer-events-none px-3.5 py-2 rounded-xl bg-slate-950/95 text-white text-xs backdrop-blur-md border border-cyan-500/60 shadow-[0_12px_30px_rgba(0,0,0,0.85)]"
            style={{
              left: `${hoveredHub.x}%`,
              top: `${hoveredHub.y - 12}%`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <span className="font-extrabold text-white font-['Manrope']">{hoveredHub.name}</span>
              <span className="text-[10px] text-cyan-300 font-mono font-bold bg-cyan-950/90 px-1.5 py-0.5 rounded border border-cyan-500/40">
                {hoveredHub.latency}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">{hoveredHub.region}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
