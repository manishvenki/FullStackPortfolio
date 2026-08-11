import React, { useState } from 'react';
import { projects } from '../data/portfolio';
import ProjectModal from './ProjectModal';
import { ExternalLink, ArrowRight, Layers, CheckCircle2, Star } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ["All", "Full Stack Development", "Full Stack + DevOps", "Full Stack + Real-Time + AI"];

  const filteredProjects = projects.filter(p => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Full Stack Development") return p.category === "FULL STACK DEVELOPMENT";
    if (activeFilter === "Full Stack + DevOps") return p.category.includes("DEVOPS");
    if (activeFilter === "Full Stack + Real-Time + AI") return p.category.includes("REAL-TIME");
    return true;
  });

  return (
    <section id="projects" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            Engineering Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Featured Full Stack Projects
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 max-w-3xl">
            Selected applications demonstrating frontend development, backend engineering, database integration, APIs, deployment, and system architecture.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mt-4"></div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all focus:outline-hidden ${
                activeFilter === filter
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Stack Grid */}
        <div className="space-y-8">
          {filteredProjects.map((project) => {
            const isDevFlow = project.id === 'devflow';

            return (
              <div
                key={project.id}
                className={`rounded-2xl transition-all duration-200 overflow-hidden ${
                  isDevFlow
                    ? 'bg-white border-2 border-blue-600 shadow-lg p-6 sm:p-8'
                    : 'bg-slate-50 border border-slate-200 hover:border-slate-300 p-6 sm:p-7'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Specs & Title (7 cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-5">
                    <div>
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                          isDevFlow
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-100 text-blue-800 border border-blue-200'
                        }`}>
                          {project.category}
                        </span>

                        {isDevFlow && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                            <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                            <span>PRIMARY FEATURED</span>
                          </span>
                        )}

                        <span className="text-xs font-mono font-bold text-slate-400">
                          PROJECT {project.number}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mt-0.5 mb-3">
                        {project.subtitle}
                      </p>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium mb-4">
                        {project.description}
                      </p>
                    </div>

                    {/* Stack Pills */}
                    <div>
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Technology Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech, i) => (
                          <span
                            key={i}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                              isDevFlow
                                ? 'bg-blue-50 text-blue-800 border border-blue-200/80'
                                : 'bg-white text-slate-700 border border-slate-200'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all ${
                          isDevFlow
                            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xs'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        <Layers className="w-4 h-4" />
                        <span>VIEW ARCHITECTURE DETAILS</span>
                      </button>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>GITHUB</span>
                        </a>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100/80 rounded-xl transition-colors"
                        >
                          <span>LIVE DEMO</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right Engineering Highlights Box (5 cols) */}
                  <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Engineering Highlights
                      </span>
                      <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        Full Stack Capabilities
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                      {project.highlights.map((bullet, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span className="leading-snug">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
