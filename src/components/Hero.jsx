import React from 'react';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  MapPin, 
  Layers, 
  Database, 
  Server, 
  Layout, 
  CheckCircle2,
  Box
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { profile, links } from '../data/portfolio';

export default function Hero() {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-50 border-b border-slate-200/60">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-slate-200/30 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-800 text-xs font-semibold shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="tracking-wide uppercase text-[11px] font-bold">
                {profile.badge}
              </span>
            </div>

            {/* Hero Main Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                FULL STACK DEVELOPER
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-blue-600 tracking-tight">
                React.js • Node.js • Express.js • MongoDB
              </p>
            </div>

            {/* Subheading & Professional Description */}
            <div className="space-y-3 max-w-2xl text-slate-600 leading-relaxed text-base sm:text-lg">
              <p className="font-medium text-slate-800">
                "{profile.supportingText}"
              </p>
              <p className="text-sm sm:text-base text-slate-600">
                {profile.bioDescription}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 active:scale-[0.99] w-full sm:w-auto text-center"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all shadow-xs hover:border-slate-400 active:scale-[0.99] w-full sm:w-auto text-center"
              >
                <Download className="w-4 h-4 text-slate-600" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Location & Social Icons */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-200/80 w-full text-slate-500 text-sm">
              <div className="flex items-center gap-1.5 font-medium text-slate-700">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>{profile.location}</span>
              </div>

              <div className="h-4 w-px bg-slate-300 hidden sm:block"></div>

              <div className="flex items-center gap-4">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-white border border-transparent hover:border-slate-200 transition-all"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>

                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-white border border-transparent hover:border-slate-200 transition-all"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>

                <a
                  href={links.email}
                  aria-label="Email Manish"
                  className="p-2 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-white border border-transparent hover:border-slate-200 transition-all"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Sophisticated FULL STACK Architecture Visual */}
          <div className="lg:col-span-5 w-full">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Card Wrapper */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 sm:p-7 relative overflow-hidden">
                
                {/* Header of Visual */}
                <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                    <span className="text-xs font-bold tracking-wider text-slate-800 uppercase">
                      FULL STACK APPLICATION ARCHITECTURE
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    End-to-End Stack
                  </span>
                </div>

                {/* Architecture Stack Cards */}
                <div className="space-y-3">
                  
                  {/* Layer 1: FRONTEND */}
                  <div className="group p-4 bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-300 rounded-xl transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100/80 rounded-lg text-blue-700">
                          <Layout className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                              FRONTEND
                            </span>
                            <span className="text-[10px] bg-blue-100 text-blue-800 font-semibold px-1.5 py-0.2 rounded">
                              UI Layer
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-slate-800 mt-0.5">
                            React.js • Tailwind CSS • JavaScript
                          </p>
                        </div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>

                  {/* Flow Arrow Down 1 */}
                  <div className="flex justify-center my-1">
                    <div className="flex flex-col items-center text-slate-400">
                      <div className="w-0.5 h-3 bg-blue-400/60"></div>
                      <div className="w-1.5 h-1.5 border-r-2 border-b-2 border-blue-500 rotate-45 -mt-1"></div>
                    </div>
                  </div>

                  {/* Layer 2: BACKEND */}
                  <div className="group p-4 bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-300 rounded-xl transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-200/80 rounded-lg text-slate-800">
                          <Server className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                              BACKEND
                            </span>
                            <span className="text-[10px] bg-slate-200 text-slate-800 font-semibold px-1.5 py-0.2 rounded">
                              API & Services
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-slate-800 mt-0.5">
                            Node.js • Express.js • REST APIs
                          </p>
                        </div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>

                  {/* Flow Arrow Down 2 */}
                  <div className="flex justify-center my-1">
                    <div className="flex flex-col items-center text-slate-400">
                      <div className="w-0.5 h-3 bg-blue-400/60"></div>
                      <div className="w-1.5 h-1.5 border-r-2 border-b-2 border-blue-500 rotate-45 -mt-1"></div>
                    </div>
                  </div>

                  {/* Layer 3: DATABASE */}
                  <div className="group p-4 bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-300 rounded-xl transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-100/80 rounded-lg text-emerald-800">
                          <Database className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold tracking-wider text-emerald-800 uppercase">
                              DATABASE
                            </span>
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.2 rounded">
                              Persistence
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-slate-800 mt-0.5">
                            MongoDB • MongoDB Atlas
                          </p>
                        </div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>

                </div>

                {/* Secondary Infrastructure Label */}
                <div className="mt-5 pt-4 border-t border-slate-100 bg-slate-50/70 rounded-xl p-3 text-center border border-slate-200/60">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                    <Box className="w-3.5 h-3.5 text-slate-400" />
                    <span>Deployment & Workflow Infrastructure</span>
                  </div>
                  <div className="text-xs font-bold text-slate-700 tracking-wide">
                    Docker • Git • CI/CD • Azure
                  </div>
                </div>

                {/* Bottom Architectural Statement */}
                <div className="mt-4 text-center">
                  <span className="text-[11px] font-semibold text-slate-500 italic">
                    "I understand the complete application stack."
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
