import React from 'react';
import { experience } from '../data/portfolio';
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            Professional Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Work Experience
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 max-w-2xl">
            Hands-on internships and development work demonstrating growth from frontend engineering into complete full-stack web application development.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mt-4"></div>
        </div>

        {/* Experience Timeline Cards */}
        <div className="space-y-8 relative">
          
          {/* Vertical Connecting Line (Desktop) */}
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-0.5 bg-slate-200 -z-0"></div>

          {experience.map((exp, index) => {
            const isFrontendExp = exp.role.includes("Frontend");

            return (
              <div
                key={index}
                className="relative bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs hover:border-slate-300 transition-all duration-200"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-100">
                  
                  {/* Left Role & Company Info */}
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl flex-shrink-0 ${
                      isFrontendExp ? 'bg-blue-600 text-white' : 'bg-slate-800 text-white'
                    }`}>
                      <Briefcase className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-slate-900">
                          {exp.role}
                        </h3>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          {exp.type}
                        </span>
                      </div>

                      <div className="text-base font-semibold text-blue-600 mt-0.5">
                        {exp.company}
                      </div>
                    </div>
                  </div>

                  {/* Right Period & Location */}
                  <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 text-xs sm:text-sm font-semibold text-slate-500">
                    <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                </div>

                {/* Role Description */}
                <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Key Accomplishments Checklist */}
                <div className="space-y-2 mb-6">
                  {exp.bulletPoints.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="leading-snug">{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                  {exp.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}

        </div>

        {/* Growth Note Banner */}
        <div className="mt-8 p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-center gap-3 text-xs sm:text-sm text-blue-900 font-medium">
          <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <span>
            <strong>Career Progression:</strong> Building strong foundations in component architecture and API integration during Frontend internships paved the way for building end-to-end full stack applications with Node.js and MongoDB.
          </span>
        </div>

      </div>
    </section>
  );
}
