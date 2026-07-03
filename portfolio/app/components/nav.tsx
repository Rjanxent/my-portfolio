import React from 'react';

import Link from "next/link";

export default function Nav() {
  const navLinks = [
    { name: "Home", href: "/", index: "⁰¹" }, 
    { name: "About", href: "/details#about", index: "⁰²" }, 
    { name: "Skills", href: "/details#skills", index: "⁰³" },
    { name: "Testimonials", href: "/details#testimonials", index: "⁰⁴" },
    { name: "Resume", href: "/details#resume", index: "⁰⁵" },
  ];

  return (
    <nav className="bg-transparent z-50 sticky top-0 font-mono py-6 px-6 select-none">
      <div className="max-w-screen-xl flex items-center justify-end mx-auto">
        <ul className="flex flex-row items-center m-0 p-0 list-none space-x-2">
          {navLinks.map((link, idx) => (
            <React.Fragment key={link.name}>
              {/* Micro technical structural operator split */}
              {idx > 0 && <span className="text-zinc-800 text-[10px] font-light select-none px-2">+</span>}
              
              <li>
                <Link
                  href={link.href}
                  className="
                    group relative py-1 text-zinc-500 hover:text-white 
                    text-xs font-bold uppercase tracking-[0.25em] 
                    transition-colors duration-300
                  "
                >
                  {/* Superscript identifier that sparks red on link focus */}
                  <span className="text-zinc-700 group-hover:text-red-500 transition-colors duration-300 mr-0.5 text-[9px] font-mono">
                    {link.index}
                  </span>
                  
                  {link.name}

                  {/* Pure terminal glow dot indicator */}
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </Link>
              </li>
            </React.Fragment>
          ))}
        </ul>
      </div>
    </nav>
  );
}