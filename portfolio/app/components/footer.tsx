import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111] py-4 px-6 border-t border-zinc-900 font-mono text-[11px] text-zinc-500 select-none">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
        
        {/* Technical Metadata Node */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-x-3 gap-y-1 uppercase text-zinc-600 tracking-wider">
          <span className="text-zinc-400 font-bold">Data Analyst</span>
          <span className="text-zinc-800">•</span>
          <a href="mailto:johnromano@example.com" className="hover:text-zinc-400 transition-colors lowercase font-sans">janxentromano030@gmail.com</a>
          <span className="text-zinc-800">•</span>
          <span className="font-sans">+63 9989026120</span>
          <span className="text-zinc-800">•</span>
          <span>Bicol,Sorsogon,Phillipines</span>
        </div>

        {/* System Copyright */}
        <div className="text-[9px] tracking-wider text-zinc-700">
          © {currentYear} // ALL RIGHTS RESERVED
        </div>

      </div>
    </footer>
  );
}