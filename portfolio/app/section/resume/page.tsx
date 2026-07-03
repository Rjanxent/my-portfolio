"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FileDown, ExternalLink } from "lucide-react";

export default function ResumeSection() {
  // Master document link pipeline
  const GOOGLE_DRIVE_URL = "https://drive.google.com/file/d/12SWx9JIJd-KMN-bJLK5doO4Yv_Dv0mia/view?usp=sharing";

  // System decryption layout fade + blur configuration
  const elementVariants = {
    hidden: { 
      opacity: 0, 
      filter: "blur(6px)",
      scale: 0.98
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      transition: { 
        duration: 0.6, 
        ease: "easeInOut",
        delay: 0.05
      }
    }
  };

  return (
    <section id="resume" className="bg-[#1c1c1c] py-12 px-6 border-t border-zinc-900 font-mono relative select-none">
      
      {/* Decorative Technical Top Accent */}
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center border-b border-zinc-950 pb-3 mb-10 text-[9px] text-zinc-600 tracking-widest">
        <div className="flex items-center gap-1.5">
          <span className="w-1 h-1 bg-red-600 rounded-full animate-ping" />
          <span>SYS_REGISTRY // DOCUMENTS_PORT</span>
        </div>
        <div>[SECURE_ACCESS]</div>
      </div>

      {/* Animated Center Hub Module */}
      <motion.div 
        className="max-w-2xl mx-auto text-center space-y-5 relative z-10"
        variants={elementVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
      >
        
        {/* Module Header */}
        <div className="space-y-1">
          <span className="text-[9px] text-red-600 tracking-[0.4em] font-bold uppercase block">
            VETTED_CREDENTIALS
          </span>
          <h2 className="text-xl font-black tracking-tight text-white uppercase font-sans">
            Curriculum Vitae
          </h2>
        </div>

        {/* Informational Subtext */}
        <p className="text-zinc-500 text-[11px] tracking-wide leading-relaxed max-w-sm mx-auto font-sans normal-case">
          Access the complete breakdown of professional competencies, technical architectures, and academic validations.
        </p>

        {/* INTERACTION HUB: Micro-interaction Enabled Button Component */}
        <div className="pt-2 flex justify-center">
          <motion.a 
            href={GOOGLE_DRIVE_URL}
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              group relative flex items-center gap-2.5 px-4 py-2.5
              bg-zinc-950 border border-zinc-900 hover:border-red-600/40
              text-zinc-400 hover:text-white text-[10px] font-bold tracking-[0.15em] uppercase
              transition-all duration-300 rounded-xs cursor-pointer overflow-hidden
            "
          >
            {/* Tech Corner Bracket Overlays */}
            <span className="absolute top-0 left-0 w-1 h-1 border-t border-l border-zinc-800 group-hover:border-red-600 transition-colors" />
            <span className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-zinc-800 group-hover:border-red-600 transition-colors" />

            <FileDown className="w-3.5 h-3.5 text-zinc-600 group-hover:text-red-500 transition-colors duration-300" />
            
            <span>EXECUTE_VIEW_RESUME</span>

            <ExternalLink className="w-3 h-3 text-zinc-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            
            <span className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </motion.a>
        </div>

      </motion.div>

      {/* Decorative Technical Bottom Accent */}
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center border-t border-zinc-950 pt-3 mt-12 text-[9px] text-zinc-700 tracking-widest">
        <div>// PORT_EOF</div>
        <div className="w-6 h-[1px] bg-zinc-900" />
      </div>

    </section>
  );
}