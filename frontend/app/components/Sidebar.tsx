"use client";

import { motion } from "framer-motion";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { name: "Alpha Trial Group", icon: "🧬" },
    { name: "Patient Records", icon: "📋" },
    { name: "Memory Banks", icon: "🏦" },
    { name: "Settings", icon: "⚙️" },
  ];

  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-72 glass-panel m-4 mr-0 rounded-3xl flex flex-col p-6 space-y-8 h-[calc(100vh-2rem)]"
    >
      <div className="flex items-center space-x-3 px-2">
        <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-cyan-500/20">
          🏥
        </div>
        <h1 className="text-xl font-black tracking-widest leading-none" style={{ color: "var(--foreground)" }}>
          CLINICAL<br/>
          <span className="text-[10px] tracking-[0.3em] font-bold uppercase" style={{ color: "var(--accent-color)" }}>Intelligence</span>
        </h1>
      </div>

      <nav className="flex-1 space-y-3">
        {menuItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <motion.button
              key={item.name}
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all text-sm font-bold group relative overflow-hidden ${
                isActive 
                  ? "active-accent" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
              style={{ color: isActive ? "var(--foreground)" : undefined }}
            >
              <span className={`text-lg transition-transform ${isActive ? "scale-110 accent-glow" : "group-hover:scale-110"}`}>
                {item.icon}
              </span>
              <span className="relative z-10" style={{ color: "var(--foreground)" }}>{item.name}</span>
              {isActive && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute inset-0 bg-cyan-500/5 -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="p-4 glass-card rounded-2xl"
      >
        <p className="text-[10px] font-black uppercase text-cyan-500 tracking-[0.2em] mb-1">Network Status</p>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
          <span className="text-xs font-bold text-slate-300">Encrypted Node</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
