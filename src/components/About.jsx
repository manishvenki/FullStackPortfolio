import React from 'react';
import { profile } from '../data/portfolio';
import { Layout, Server, Database, Container, ShieldCheck, Check } from 'lucide-react';

export default function About() {
  const coreCompetencies = [
    "Full-Stack Web Architectures",
    "React.js Component Design",
    "Node.js & Express.js APIs",
    "MongoDB & Data Modeling",
    "RESTful API Integration",
    "JWT Authentication & Security",
    "CRUD Data Handling",
    "Docker Containerization"
  ];

  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            Full Stack Engineering Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-blue-600 rounded-full mt-3"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Narrative (8 cols) */}
          <div className="lg:col-span-7 space-y-6 text-slate-600 text-base sm:text-lg leading-relaxed">
            <p className="font-medium text-slate-800 text-lg sm:text-xl leading-snug">
              {profile.aboutParagraphs[0]}
            </p>

            <p>
              {profile.aboutParagraphs[1]}
            </p>

            <p className="text-slate-600 text-base">
              {profile.aboutParagraphs[2]}
            </p>

            {/* Core Competencies Checklist */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                Core Development Competencies
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {coreCompetencies.map((comp, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <div className="p-1 rounded bg-emerald-50 text-emerald-600 border border-emerald-200">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Highlights Cards (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Card 1: Frontend */}
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/30 transition-all">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                <Layout className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-1">
                Frontend Interfaces
              </h4>
              <p className="text-xs text-slate-600 leading-normal">
                Designing responsive React.js UIs with modern component structure and state management.
              </p>
            </div>

            {/* Card 2: Backend */}
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/30 transition-all">
              <div className="w-10 h-10 rounded-lg bg-slate-200 text-slate-800 flex items-center justify-center mb-3">
                <Server className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-1">
                Backend Services & APIs
              </h4>
              <p className="text-xs text-slate-600 leading-normal">
                Constructing Node.js and Express.js REST APIs with structured middleware and routing.
              </p>
            </div>

            {/* Card 3: Database */}
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl hover:border-emerald-300 hover:bg-emerald-50/30 transition-all">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-1">
                Database Workflows
              </h4>
              <p className="text-xs text-slate-600 leading-normal">
                Structuring MongoDB collections, CRUD handlers, and data persistence models.
              </p>
            </div>

            {/* Card 4: DevOps & Cloud */}
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl hover:border-slate-400 transition-all">
              <div className="w-10 h-10 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center mb-3">
                <Container className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-1">
                Deployment & Workflows
              </h4>
              <p className="text-xs text-slate-600 leading-normal">
                Utilizing Docker, GitHub Actions, and Azure for reproducible application environments.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
