"use client";

import { useState, useEffect, useRef } from "react";
import { RefreshCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Clinical System Ready. Connection Secure. How can I assist with trial data today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.response }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages((prev) => [...prev, { role: "assistant", content: "Error: Clinical uplink interrupted." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4 p-4">
      {/* Status Banner */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-2xl p-4 flex justify-between items-center shadow-lg"
      >
        <div className="flex items-center space-x-4">
          <div className="text-2xl">🧠</div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest" style={{ color: "var(--foreground)" }}>Active Memory Node</h3>
            <p className="text-[10px] accent-glow font-bold uppercase tracking-thicker" style={{ color: "var(--accent-color)" }}>Hindsight: CTA-2024</p>
          </div>
        </div>
        <div className="text-right hidden md:flex items-center space-x-4">
          <motion.button
            whileHover={{ rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setMessages([{ role: "assistant", content: "Clinical System Reset. Session Cleared. New Query Ready." }])}
            className="p-2 rounded-full hover:bg-white/5 border border-white/0 hover:border-white/10 transition-colors group"
            title="Start New Chat"
          >
            <RefreshCcw 
              className="w-5 h-5 text-slate-500 group-hover:text-cyan-500 transition-colors" 
              strokeWidth={3}
            />
          </motion.button>

          <div className="border-l border-white/10 h-8 mx-2" />
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Latency</p>
            <p className="text-xs font-mono text-emerald-400">14ms</p>
          </div>
        </div>

      </motion.div>

      {/* Chat Container */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex-1 glass-panel rounded-[2rem] overflow-hidden flex flex-col relative shadow-[0_0_40px_rgba(0,186,255,0.05)]"
      >
        {/* Anti-Gravity Shadow Glow */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,186,255,0.02)]" />
        
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar relative z-10">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div 
                  className={`max-w-[80%] px-6 py-4 rounded-3xl text-sm font-medium leading-relaxed shadow-lg ${
                    msg.role === "user" 
                      ? "bg-cyan-600/20 border border-cyan-500/30 rounded-br-none" 
                      : "glass-card rounded-bl-none border-white/10"
                  }`}
                  style={{ color: "var(--foreground)" }}
                >
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="glass-card px-6 py-4 rounded-3xl rounded-bl-none border-white/10">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white/[0.02] border-t border-white/10">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Query clinical trial protocols..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-20 text-sm focus:outline-none transition-all placeholder:text-slate-600 font-medium"
              style={{ color: "var(--foreground)", borderColor: "var(--accent-color)" }}
            />
            <button
              onClick={handleSend}
              className="absolute right-2 px-6 py-2 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-lg active:scale-95"
              style={{ backgroundColor: "var(--accent-color)" }}
            >
              Send
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
