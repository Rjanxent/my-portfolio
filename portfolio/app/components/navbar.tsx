import React from 'react';
// npm i lucide-react (if not already installed)
import { Terminal } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-[#111]/95 backdrop-blur-md border-b border-zinc-900 sticky top-0 z-[1000] font-mono px-6 py-4 transition-all duration-300">
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center">
        
        {/* Core Branded Node Identity */}
        <div className="flex items-center gap-2.5 group cursor-default select-none">
          <Terminal className="w-4 h-4 text-red-600 group-hover:rotate-6 transition-transform" />
          <div className="text-sm tracking-widest text-zinc-400 group-hover:text-white transition-colors uppercase">
            <span className="font-black text-white">JOHN</span>_ROMANO
          </div>
          {/* Active pipeline status pulse indicator */}
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse opacity-75" />
        </div>

        {/* Telemetry Index Navigation Links */}
        <ul className="flex items-center gap-6 text-[11px] tracking-[0.15em] uppercase font-bold m-0 p-0 list-none">
          <li>
            <a 
              href="/" 
              className="text-red-500 hover:text-red-400 transition-colors duration-200 select-none"
            >
              //_HOME
            </a>
          </li>
          
          {["about", "skills", "testimonials", "resume"].map((target) => (
            <li key={target}>
              <a 
                href={`#${target}`} 
                className="relative text-zinc-500 hover:text-white transition-colors duration-300 py-1 block group select-none"
              >
                {target}
                {/* Asymmetric micro line effect on link hover */}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-red-600 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
}