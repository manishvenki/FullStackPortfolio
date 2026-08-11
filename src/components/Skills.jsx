import React, { useState } from 'react';
import { skills } from '../data/portfolio';
import { Code2, Server, Database, Terminal, Cloud, Wrench, Check } from 'lucide-react';

const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  Databases: Database,
  Languages: Terminal,
  "DevOps & Cloud": Cloud,
  Tools: Wrench
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...Object.keys(skills)];

  return (
    <section id="skills" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            Technical Stack & Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Technical Skills
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 max-w-2xl">
            Text-first breakdown of Manish's practical engineering technologies, frameworks, databases, and development tooling.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mt-4"></div>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all focus:outline-hidden ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills)
            .filter(([category]) => activeCategory === "All" || activeCategory === category)
            .map(([category, items]) => {
              const Icon = categoryIcons[category] || Code2;
              const isPrimaryStack = category === "Frontend" || category === "Backend" || category === "Databases";

              return (
                <div
                  key={category}
                  className={`bg-white rounded-2xl border transition-all duration-200 p-6 ${
                    isPrimaryStack 
                      ? 'border-slate-300 shadow-xs hover:border-blue-400' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${
                        isPrimaryStack ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          {category}
                        </h3>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {items.length} Technologies
                        </span>
                      </div>
                    </div>

                    {isPrimaryStack && (
                      <span className="text-[10px] font-bold tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 uppercase">
                        Core
                      </span>
                    )}
                  </div>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, i) => (
                      <div
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold hover:border-blue-300 hover:bg-blue-50/50 transition-colors"
                      >
                        <Check className="w-3 h-3 text-blue-600" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>

      </div>
    </section>
  );
}
