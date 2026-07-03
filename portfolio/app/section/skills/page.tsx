"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, FileJson, BarChart3, LineChart, FileSpreadsheet } from "lucide-react";

const COMPONENT_REGISTRY = [
  // Data Analyst Engine Core
  { name: "SQL databases", tag: "DB", id: "01", icon: <Database className="w-4 h-4 text-[#0064a5]" /> },
  { name: "ETL Processes", tag: "ETL", id: "02", icon: <FileJson className="w-4 h-4 text-[#ff9900]" /> },
  { name: "Python / Analytics", tag: "PY", id: "03", icon: <BarChart3 className="w-4 h-4 text-[#ffde57]" /> },
  { name: "Data Visualization", tag: "VIZ", id: "04", icon: <LineChart className="w-4 h-4 text-[#ffcc00]" /> },
  { name: "Microsoft Excel", tag: "XL", id: "05", icon: <FileSpreadsheet className="w-4 h-4 text-[#107c41]" /> },

  // Advanced Front-End Stack
  { name: "Next.js Framework", tag: "NXT", id: "06", icon: <span className="text-white font-bold text-[10px] px-1 bg-black border border-zinc-800 rounded-sm">N</span> },
  { name: "React.js Ecosystem", tag: "RCT", id: "07", icon: <span className="text-[#61dafb] text-sm font-bold leading-none">R</span> },
  { name: "Tailwind CSS Layouts", tag: "TW", id: "08", icon: <span className="text-[#38b2ac] text-[10px] font-bold">TW</span> },
  { name: "JavaScript Core", tag: "JS", id: "09", icon: <span className="text-[#f0db4f] bg-black px-1 text-[10px] font-bold">JS</span> },
  { name: "HTML5 & CSS3 Matrix", tag: "UI", id: "10", icon: <span className="text-orange-600 font-bold text-xs">H</span> },
];

export default function SkillsSection() {
  // Container orchestrates the staggered entry sequence
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.08, 
        delayChildren: 0.1 
      }
    }
  };

  // Pure clean fade reveal variant for individual items
  const capsuleVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="bg-[#1c1c1c] py-12 px-6 text-white overflow-hidden border-t border-zinc-900 font-mono relative">
      
      {/* Shortened Header Module */}
      <div className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-900 pb-4 mb-10 text-xs tracking-widest gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-black uppercase text-white tracking-[0.2em]">// ENVIRONMENT_MATRIX</h2>
          <span className="text-[9px] text-zinc-600 hidden md:inline">SYSTEM_INDEX_FLUID</span>
        </div>
        <span className="text-[9px] text-zinc-500 uppercase">SYS_STABLE_UPTIME_100%</span>
      </div>

      {/* Condensed Floating Capsule Arena */}
      <motion.div 
        className="w-full max-w-5xl mx-auto flex flex-wrap justify-center gap-3 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
      >
        {COMPONENT_REGISTRY.map((skill, idx) => {
          // Keep the original alternate floating animations active
          const floatAnimation = idx % 2 === 0 
            ? "[animation:subtleFloat_5s_ease-in-out_infinite]" 
            : "[animation:subtleFloatAlt_4s_ease-in-out_infinite]";
          
          return (
            <motion.div 
              key={skill.id}
              variants={capsuleVariants}
              whileHover={{ scale: 1.03 }}
              className={`${floatAnimation} group flex items-center gap-3 bg-zinc-950/40 hover:bg-black border border-zinc-900 hover:border-red-600/50 px-4 py-2 rounded-full cursor-default transition-all duration-300 select-none backdrop-blur-xs`}
            >
              {/* Internal Branded Technical Icon */}
              <div className="flex items-center justify-center w-5 h-5 transition-transform duration-300 group-hover:scale-110">
                {skill.icon}
              </div>

              {/* Skill Text Component */}
              <span className="text-xs font-bold text-zinc-400 group-hover:text-white tracking-wide transition-colors uppercase whitespace-nowrap">
                {skill.name}
              </span>

              {/* Clean System Metadata Tag */}
              <span className="text-[8px] bg-zinc-900 border border-zinc-800/60 group-hover:border-red-900/40 text-zinc-500 group-hover:text-red-500 px-1.5 py-0.5 rounded-full transition-colors font-mono">
                {skill.tag}_0{skill.id}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Lower Termination Block */}
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center border-t border-zinc-900 pt-4 mt-12 text-[9px] text-zinc-600 tracking-widest">
        <div>// REGISTRY_STREAM_COMPLETE</div>
        <div className="w-16 h-[1px] bg-red-600/40" />
      </div>

      {/* Retain the safe raw keyframes injection for active system simulation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes subtleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes subtleFloatAlt {
          0%, 100% { transform: translateY(-3px); }
          50% { transform: translateY(3px); }
        }
      `}} />

    </section>
  );
}