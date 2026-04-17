"use client";

import { useState, useEffect, useMemo } from "react";
import Sidebar from "./components/Sidebar";
import ChatInterface from "./components/ChatInterface";
import { motion, AnimatePresence, useSpring } from "framer-motion";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Patient Records");
  const [theme, setTheme] = useState("dark"); // dark, light, custom
  const [accentColor, setAccentColor] = useState("#06b6d4");
  
  // Background Controls
  const [bubbleColor, setBubbleColor] = useState("#06b6d4");
  const [bubbleSize, setBubbleSize] = useState(35); // px default

  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsClient(true);
    
    // Initial loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // 3 seconds loading

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timer);
    };
  }, []);

  // Apply theme-related styles to the document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.style.setProperty("--background", "#f8fafc");
      root.style.setProperty("--foreground", "#0f172a");
      root.style.setProperty("--accent-color", "#0ea5e9");
    } else if (theme === "dark") {
      root.style.setProperty("--background", "#020617");
      root.style.setProperty("--foreground", "#f8fafc");
      root.style.setProperty("--accent-color", "#06b6d4");
    } else if (theme === "custom") {
      root.style.setProperty("--background", "#020617");
      root.style.setProperty("--foreground", "#f8fafc");
      root.style.setProperty("--accent-color", accentColor);
    }
  }, [theme, accentColor]);

  const renderContent = () => {
    switch (activeTab) {
      case "Alpha Trial Group":
        return <PlaceholderView title="Alpha Trial Group" desc="Cohorts and screening protocols." icon="🧬" />;
      case "Patient Records":
        return <ChatInterface />;
      case "Memory Banks":
        return <PlaceholderView title="Memory Banks" desc="Persistence layers." icon="🏦" />;
      case "Settings":
        return (
          <SettingsView 
            theme={theme} setTheme={setTheme} 
            accentColor={accentColor} setAccentColor={setAccentColor}
            bubbleColor={bubbleColor} setBubbleColor={setBubbleColor}
            bubbleSize={bubbleSize} setBubbleSize={setBubbleSize}
          />
        );
      default:
        return <ChatInterface />;
    }
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen accentColor={accentColor} />}
      </AnimatePresence>

      <main 
        className="flex h-screen relative overflow-hidden font-sans transition-colors duration-500"
        style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
      >
        {isClient && (
          <BackgroundElements 
            accentColor={accentColor} 
            bubbleColor={bubbleColor} 
            bubbleSize={bubbleSize}
            mousePos={mousePos}
          />
        )}
        
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <div className="flex-1 relative z-10 flex flex-col p-4">
          <AnimatePresence mode="wait">
            {!isLoading && (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }} 
                className="flex-1 h-full"
              >
                {renderContent()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </>
  );
}

function LoadingScreen({ accentColor }: { accentColor: string }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] bg-[#020617] flex flex-col items-center justify-center p-8 overflow-hidden"
    >
      {/* Background Ambience */}
      <div 
        className="absolute w-[80vw] h-[80vw] rounded-full blur-[150px] opacity-20 animate-pulse"
        style={{ backgroundColor: accentColor }}
      />
      
      <div className="relative z-10 text-center space-y-8">
        <motion.div 
          animate={{ 
            scale: [1, 1.25, 1.1, 1.25, 1],
          }}
          transition={{ 
            duration: 1.2, 
            repeat: Infinity, 
            ease: "easeInOut",
            times: [0, 0.2, 0.4, 0.6, 1]
          }}
          className="w-24 h-24 border-4 border-white/5 border-t-pink-500 rounded-full mx-auto relative flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.2)]"
          style={{ borderColor: `rgba(255,255,255,0.05)`, borderTopColor: accentColor }}
        >
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
            <span className="text-4xl filter drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]">❤️</span>
          </div>
        </motion.div>


        <div className="space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-black text-white tracking-[0.4em] uppercase italic"
          >
            Initializing Unit
          </motion.h2>
          
          {/* ECG Pulse Line */}
          <div className="w-64 h-12 mx-auto relative overflow-hidden flex items-center">
            <svg viewBox="0 0 200 40" className="w-full h-full stroke-current" style={{ color: accentColor }}>
              <motion.path
                d="M 0 20 L 40 20 L 50 10 L 60 30 L 70 20 L 100 20 L 110 5 L 120 35 L 130 20 L 160 20 L 170 15 L 180 25 L 200 20"
                fill="transparent"
                strokeWidth="2"
                strokeDasharray="200"
                strokeDashoffset="200"
                animate={{ 
                  strokeDashoffset: [200, 0, -200],
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              />
              <motion.path
                d="M 0 20 L 40 20 L 50 10 L 60 30 L 70 20 L 100 20 L 110 5 L 120 35 L 130 20 L 160 20 L 170 15 L 180 25 L 200 20"
                fill="transparent"
                strokeWidth="2"
                opacity="0.3"
              />
            </svg>
          </div>

          <motion.p 
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]"
          >
            Establishing Clinical Uplink...
          </motion.p>
        </div>


        <div className="pt-12 grid grid-cols-2 gap-x-12 gap-y-4 opacity-40">
           {["Neural-Link", "Memory-Bank", "Bio-Metric", "Auth-Node"].map((check) => (
             <div key={check} className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">{check} [OK]</span>
             </div>
           ))}
        </div>
      </div>
    </motion.div>
  );
}

function BackgroundElements({ accentColor, bubbleColor, bubbleSize, mousePos }: any) {
  const bubbles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // %
      y: Math.random() * 100, // %
      speed: 0.2 + Math.random() * 0.5,
      scale: 0.3 + Math.random() * 0.7,
      offset: Math.random() * 1000,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] blur-[120px] rounded-full opacity-20 transition-colors duration-700"
        style={{ backgroundColor: accentColor }}
      />
      
      {bubbles.map((b) => (
        <Bubble 
          key={b.id} 
          data={b} 
          mousePos={mousePos} 
          bubbleSize={bubbleSize} 
          bubbleColor={bubbleColor} 
        />
      ))}
    </div>
  );
}

function Bubble({ data, mousePos, bubbleSize, bubbleColor }: any) {
  const springConfig = { damping: 20, stiffness: 100 };
  const dx = useSpring(0, springConfig);
  const dy = useSpring(0, springConfig);

  useEffect(() => {
    const bubbleX = (data.x / 100) * window.innerWidth;
    const bubbleY = (data.y / 100) * window.innerHeight;
    
    const dist = Math.hypot(mousePos.x - bubbleX, mousePos.y - bubbleY);
    const maxDist = 250; 

    if (dist < maxDist) {
      const angle = Math.atan2(bubbleY - mousePos.y, bubbleX - mousePos.x);
      const push = (maxDist - dist) * 0.5; 
      dx.set(Math.cos(angle) * push);
      dy.set(Math.sin(angle) * push);
    } else {
      dx.set(0);
      dy.set(0);
    }
  }, [mousePos, data.x, data.y, dx, dy]);

  return (
    <motion.div
      className="absolute rounded-full"
      style={{ 
        left: `${data.x}%`, 
        top: `${data.y}%`, 
        width: bubbleSize * data.scale, 
        height: bubbleSize * data.scale,
        backgroundColor: bubbleColor,
        boxShadow: `0 0 15px ${bubbleColor}66`,
        x: dx,
        y: dy
      }}
      animate={{ 
        y: [0, -20, 0],
        opacity: [0.2, 0.4, 0.2]
      }}
      transition={{ 
        duration: 3 + (data.id % 3), 
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );
}

function SettingsView({ 
  theme, setTheme, 
  accentColor, setAccentColor, 
  bubbleColor, setBubbleColor, 
  bubbleSize, setBubbleSize 
}: any) {
  return (
    <div className="w-full h-full flex items-center justify-center p-8 overflow-y-auto">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel max-w-2xl w-full p-12 rounded-[3rem] space-y-8 shadow-2xl custom-scrollbar max-h-full overflow-y-auto"
      >
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-widest uppercase italic" style={{ color: "var(--foreground)" }}>Diagnostic Configuration</h2>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black uppercase text-cyan-500 tracking-[0.2em]">Interface Calibrations</label>
          <div className="grid grid-cols-3 gap-2">
            {["light", "dark", "custom"].map((t) => (
              <button key={t} onClick={() => setTheme(t)} className={`py-3 rounded-xl border-2 transition-all font-bold uppercase text-[9px] tracking-widest ${theme === t ? "border-cyan-500 bg-cyan-500/10 text-white" : "border-white/5 bg-white/5 text-slate-500"}`}>
                {t}
              </button>
            ))}
          </div>
          {theme === "custom" && (
            <div className="flex items-center space-x-4 p-4 glass-card rounded-2xl">
              <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="w-10 h-10 rounded-full cursor-pointer bg-transparent border-none appearance-none" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Accent</p>
            </div>
          )}
        </div>

        <div className="space-y-4 pt-6 border-t border-white/5">
          <label className="text-[10px] font-black uppercase text-pink-500 tracking-[0.2em]">Cytological Particles</label>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Particle Color</p>
              <input type="color" value={bubbleColor} onChange={(e) => setBubbleColor(e.target.value)} className="w-full h-8 rounded-lg cursor-pointer bg-white/5 border-none" />
            </div>
            <div className="space-y-2">
              <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Particle Size ({bubbleSize}px)</p>
              <input type="range" min="5" max="60" value={bubbleSize} onChange={(e) => setBubbleSize(Number(e.target.value))} className="w-full accent-pink-500 cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-center opacity-50">
          <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-500">Repulsion Fields Active • v2.1-Alpha</span>
        </div>
      </motion.div>
    </div>
  );
}

function PlaceholderView({ title, desc, icon }: any) {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="glass-panel max-w-2xl w-full p-12 rounded-[3rem] text-center space-y-6 relative overflow-hidden">
        <div className="text-6xl mb-4">{icon}</div>
        <h2 className="text-3xl font-black tracking-widest uppercase italic" style={{ color: "var(--foreground)" }}>{title}</h2>
        
        <div className="py-2">
          <span className="text-5xl font-black italic tracking-tighter accent-glow uppercase" style={{ color: "var(--accent-color)" }}>
            Coming Soon!
          </span>
        </div>

        <p className="text-slate-400 text-lg leading-relaxed max-w-md mx-auto">{desc}</p>
        
        <div className="pt-8">
          <div className="inline-flex items-center space-x-2 px-6 py-2 bg-white/5 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">Node Syncing in Progress</span>
          </div>
        </div>
      </div>
    </div>
  );
}
