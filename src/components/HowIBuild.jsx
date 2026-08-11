import React from 'react';
import { howIBuild } from '../data/portfolio';
import { Layout, Server, Database, GitBranch, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const icons = {
  "01": Layout,
  "02": Server,
  "03": Database,
  "04": GitBranch
};

export default function HowIBuild() {
  return (
    <section id="how-i-build" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            Engineering Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How I Build
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 max-w-2xl">
            A systematic end-to-end approach across frontend interfaces, backend APIs, database management, and deployment pipelines.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mt-4"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howIBuild.map((card) => {
            const IconComponent = icons[card.id] || Layout;
            const isFeatured = card.featured;

            return (
              <div
                key={card.id}
                className={`relative rounded-2xl flex flex-col justify-between transition-all duration-200 ${
                  isFeatured
                    ? 'bg-white border-2 border-blue-600/90 shadow-md hover:shadow-xl hover:-translate-y-1 p-6'
                    : 'bg-slate-100/80 border border-slate-200/90 shadow-2xs hover:bg-white hover:border-slate-300 p-6'
                }`}
              >
                <div>
                  {/* Top Badge & Number */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md tracking-wider ${
                      isFeatured
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-200 text-slate-700 font-semibold'
                    }`}>
                      {card.id} — CORE STACK
                    </span>
                    
                    <div className={`p-2 rounded-xl ${
                      isFeatured ? 'bg-blue-50 text-blue-700' : 'bg-slate-200 text-slate-600'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-2">
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                {/* Tech Pills List */}
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                    Technologies & Concepts
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {card.tech.map((item, i) => (
                      <span
                        key={i}
                        className={`text-xs font-medium px-2.5 py-1 rounded-md ${
                          isFeatured
                            ? 'bg-slate-100 text-slate-800 border border-slate-200/80'
                            : 'bg-white text-slate-700 border border-slate-200'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Visual Priority Note */}
        <div className="mt-8 p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span>
              <strong>Primary Focus:</strong> Frontend (React.js), Backend (Node.js/Express.js), and Database (MongoDB) form 90% of active development workflows.
            </span>
          </div>
          <span className="font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200 whitespace-nowrap">
            Full Stack Architecture First
          </span>
        </div>

      </div>
    </section>
  );
}
