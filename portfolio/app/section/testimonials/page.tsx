"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from "lucide-react";

const TESTIMONIALS_DATA = [
  {
    id: "01",
    name: "Marry Collins",
    role: "CA",
    image: "Collins.png",
    quote: "John is an excellent worker. I've given him projects with vague or confusing instructions and within 24 hours he has a great concept that gets me really excited about what he's come up with. What's nice is that John will ask questions to clarify the instructions so he can offer more than one option. His work has been a huge asset to my team."
  },
  {
    id: "02",
    name: "Daniel Moore",
    role: "NY",
    image: "Moore.png",
    quote: "I have experience as a Data Analyst and I have worked in the industry for over 10 years, so I can safely say that I know what makes a good Data Analyst. John is one of the best that I've ever come across! He has a natural talent for job. His ability to be creative with his work is also something that sets him apart from others."
  },
  {
    id: "03",
    name: "Carol Hill",
    role: "MI",
    image: "Hill.png",
    quote: "I've been working with him for the past 2 years and he has never disappointed me. He follows all the deadlines, is attentive to my needs and always delivers something better than what I had a vision of."
  }
];

export default function Testimonials() {
  // Balanced container cascade parameters
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.12, // Sequential decryption delay pattern
        delayChildren: 0.1 
      }
    }
  };

  // Cryptographic decryption fade + blur variant
  const cardVariants = {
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
        duration: 0.55, 
        ease: "easeInOut" 
      }
    }
  };

  return (
    <section id="testimonials" className="bg-[#111] py-16 px-6 border-t border-zinc-900 font-mono relative">
      
      {/* 1. TOP SECTION TECHNICAL ACCENT BAR */}
      <div className="w-full max-w-6xl mx-auto flex justify-between items-center border-b border-zinc-800 pb-4 mb-12 text-xs text-zinc-500 tracking-widest">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-red-600 animate-pulse rounded-full" />
          <span>SYS_MODULE // USER_VERIFICATION_LOG</span>
        </div>
        <div className="hidden sm:block text-[10px] text-zinc-600">FEED // VALIDATED</div>
      </div>

      <div className="w-full max-w-6xl mx-auto text-left md:text-center space-y-3 mb-16">
        <span className="text-xs text-red-600 tracking-[0.4em] font-bold uppercase block">
          Testimonials
        </span>
        <h2 className="text-3xl font-black tracking-tight text-white uppercase">
          SYSTEM_VALIDATION
        </h2>
      </div>

      {/* 2. DECRYPTION MATRIX REVEAL GRID */}
      <motion.div 
        className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
      >
        {TESTIMONIALS_DATA.map((client) => (
          <motion.div 
            key={client.id} 
            variants={cardVariants}
            whileHover={{ y: -5 }} // Clean elevation layout response on desktop hover assets
            className="group relative bg-zinc-950/40 border border-zinc-900 hover:border-red-600/40 p-6 flex flex-col justify-between gap-6 transition-all duration-300"
          >
            {/* Tech Corner Brackets */}
            <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-zinc-800 group-hover:border-red-600 transition-colors duration-300" />
            <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-zinc-800 group-hover:border-red-600 transition-colors duration-300" />

            {/* Upper Telemetry Header */}
            <div className="w-full flex justify-between items-center text-[9px] text-zinc-600 tracking-wider">
              <div className="flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-zinc-700 group-hover:text-red-500 transition-colors" />
                <span>LOG_REF_{client.id}</span>
              </div>
              <span>[SECURE_AUTH]</span>
            </div>

            {/* Testimonial Core Quote Block */}
            <div className="flex-grow">
              <p className="text-zinc-400 group-hover:text-zinc-300 text-xs md:text-sm tracking-wide leading-relaxed font-sans normal-case border-l border-zinc-800 group-hover:border-red-900/60 pl-3 transition-colors duration-300">
                "{client.quote}"
              </p>
            </div>

            {/* User Identity Profile Component */}
            <div className="flex items-center gap-4 border-t border-zinc-900/60 pt-4 mt-2">
              <div className="w-16 h-16 rounded-xs border border-zinc-800 group-hover:border-zinc-700 bg-black/50 overflow-hidden flex-shrink-0 p-0.5 transition-colors duration-300">
                <img 
                  src={client.image} 
                  alt={client.name} 
                  className="w-full h-full object-cover rounded-2xs filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500" 
                />
              </div>
              <div className="overflow-hidden">
                <h4 className="text-zinc-200 group-hover:text-white font-bold text-sm tracking-wide uppercase transition-colors truncate">
                  {client.name}
                </h4>
                <p className="text-[10px] text-zinc-500 group-hover:text-red-500 font-mono tracking-widest uppercase transition-colors truncate mt-1">
                  LOC_ID // <span className="text-zinc-400 group-hover:text-white transition-colors">{client.role}</span>
                </p>
              </div>
            </div>

          </motion.div>
        ))}
      </motion.div>

      {/* 3. LOWER SECTION TERMINATION ACCENT */}
      <div className="w-full max-w-6xl mx-auto flex justify-between items-center border-t border-zinc-900 pt-4 mt-16 text-[9px] text-zinc-600 tracking-widest">
        <div>// END_OF_VERIFIED_DEVICES_LOG</div>
        <div className="w-12 h-[1px] bg-red-600/40" />
      </div>

    </section>
  );
}