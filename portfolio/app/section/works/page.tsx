import React from 'react';

const PROJECTS = [1, 2, 3]; // Placeholder for your future project data

export default function Works() {
  return (
    <section id="works" className="bg-[#111] py-20 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <h2 className="text-[#ff5c5c] text-3xl font-bold uppercase tracking-tighter mb-12 text-center">
          Featured Works
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project} 
              className="group relative aspect-video bg-[#1a1c22] border border-gray-700 rounded-lg overflow-hidden flex items-center justify-center transition-all hover:border-[#ff5c5c]/50"
            >
              {/* Placeholder Content */}
              <div className="text-center p-6">
                <div className="w-12 h-12 border-2 border-dashed border-gray-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:border-[#ff5c5c] transition-colors">
                  <span className="text-gray-500 text-2xl group-hover:text-[#ff5c5c]">+</span>
                </div>
                <p className="text-gray-500 font-medium group-hover:text-gray-300">Project {project} Placeholder</p>
                <p className="text-gray-600 text-sm mt-2">Content coming soon...</p>
              </div>

              {/* Hover Overlay Effect */}
              <div className="absolute inset-0 bg-[#ff5c5c]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}