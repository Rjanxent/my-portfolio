"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  // Container animation configuration for staggered child entries
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  // Upward slide-fade variant for content blocks
  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section 
      id="about" 
      className="relative min-h-screen w-full bg-[#111] flex flex-col justify-between overflow-hidden px-6 md:px-16 py-12 text-white scroll-mt-6"
    >
      
      {/* Top Meta Bar */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center border-b border-zinc-900 pb-4 font-mono text-xs text-zinc-500 tracking-widest">
        <div>// ARCHITECTURE_DEFN [01]</div>
        <div className="text-red-600 animate-pulse">● LIVE_STREAM_CONNECTED</div>
      </div>

      {/* Main Split Layout Wrapper */}
      <motion.div 
        className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 my-auto items-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20%" }}
      >
        
        {/* Left Side: Text Interface (7 Columns) */}
        <div className="lg:col-span-7 space-y-8 font-mono">
          <motion.div className="space-y-2" variants={itemVariants}>
            <span className="text-xs text-red-600 tracking-[0.4em] font-bold uppercase block">ANALYSIS_PROFILE</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
              ABOUT <span className="text-zinc-500">ME</span>
            </h2>
          </motion.div>

          <motion.div 
            className="space-y-4 text-sm md:text-base text-zinc-300 tracking-wide normal-case font-sans leading-relaxed max-w-2xl border-l border-zinc-800 pl-6"
            variants={itemVariants}
          >
            <p>
              I’m an aspiring <span className="text-white font-bold font-mono">Data Analyst</span> focused on transforming data into insights that drive smarter decisions. 
              With a foundation built in Information Technology, I combine structured problem-solving with rigorous analytical thinking to explore complex trends, build interactive dashboards, and translate raw data streams into stories.
            </p>
            <p className="text-zinc-400">
              I thrive at the intersection of logic and curiosity, engineering pipelines that convert functional chaos into elegant, optimized clarity.
            </p>
          </motion.div>

          {/* Quick Technical Stats Grid */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-zinc-900"
            variants={itemVariants}
          >
            <div>
              <p className="text-[10px] text-zinc-500 tracking-widest uppercase">DB_ENGINE</p>
              <p className="text-xs text-zinc-200 mt-1">SQL / POSTGRES / ETL</p>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 tracking-widest uppercase">ANALYTICS_CORE</p>
              <p className="text-xs text-zinc-200 mt-1">PYTHON / EXCEL</p>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 tracking-widest uppercase">BI_PIPELINE</p>
              <p className="text-xs text-zinc-200 mt-1">POWER BI / TABLEAU</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Cyberpunk Backglow & Image Assembly */}
        <motion.div 
          className="lg:col-span-5 flex justify-center items-center relative"
          variants={itemVariants}
        >
          <div className="absolute w-full h-[1px] bg-zinc-900/60 left-0 top-1/2 -z-10" />
          <div className="absolute h-full w-[1px] bg-zinc-900/60 top-0 left-1/2 -z-10" />
          
          <div className="relative w-full max-w-sm aspect-[4/5] bg-zinc-950 border border-zinc-800 p-3 group transition-all duration-500 hover:border-red-900/60">
            <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/10 group-hover:blur-xl transition-all duration-700 -z-10" />
            
            <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-600" />
            <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-600" />
            <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-600" />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-600" />
            
            <div className="relative w-full h-full overflow-hidden drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
              <Image
                src="/photo.png"
                alt="Portrait"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </motion.div>

      </motion.div> {/* <-- Correct placement enclosing the full layout grid */}

      {/* Bottom Frame Footer */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-end font-mono text-[9px] text-zinc-600 tracking-widest pt-4 border-t border-zinc-900">
        <div>[PAGE_02 // SYSTEM_OVERVIEW]</div>
        <div>OPTIMAL_PERFORMANCE_TRUE</div>
      </div>
    </section>
  );
}