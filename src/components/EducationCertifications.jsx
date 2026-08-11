import React from 'react';
import { education, certifications } from '../data/portfolio';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function EducationCertifications() {
  return (
    <section id="education" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Education (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
                Academic Qualifications
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Education
              </h2>
              <div className="w-12 h-1 bg-blue-600 rounded-full mt-3"></div>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 hover:border-blue-300 hover:bg-blue-50/20 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 text-blue-700 rounded-xl flex-shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-slate-900">
                          {edu.degree}
                        </h3>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          {edu.period}
                        </span>
                      </div>

                      <div className="text-sm font-semibold text-blue-600">
                        {edu.institution}
                      </div>

                      <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{edu.location}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 pt-2 leading-relaxed">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
                Industry Credentials
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Certifications
              </h2>
              <div className="w-12 h-1 bg-blue-600 rounded-full mt-3"></div>
            </div>

            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 space-y-3">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-100">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                        {cert.title}
                      </h4>
                      <span className="text-[11px] font-medium text-slate-500">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 whitespace-nowrap">
                    {cert.category}
                  </span>
                </div>
              ))}

              <div className="pt-2 text-center text-xs text-slate-500 font-medium">
                Certifications support Manish's core software engineering profile.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
