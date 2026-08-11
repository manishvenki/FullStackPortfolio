import React from 'react';
import { profile, links } from '../data/portfolio';
import { Mail, Phone, MapPin, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Contact() {
  return (
    <div>
      {/* FINAL PRE-FOOTER CTA SECTION */}
      <section className="py-16 bg-blue-600 text-white relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-blue-500/30 rounded-full blur-2xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Have a project or opportunity in mind?
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto font-medium mb-8">
            "Let's build something useful."
          </p>
          <a
            href={`mailto:${links.rawEmail}`}
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-blue-700 bg-white hover:bg-blue-50 rounded-xl transition-all shadow-lg hover:shadow-xl active:scale-[0.99]"
          >
            <span>Get In Touch</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section id="contact" className="py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-12 shadow-sm space-y-8 text-center">
            
            {/* Section Heading & Subheading */}
            <div className="flex flex-col items-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
                Open For Collaboration
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Let's Build Something.
              </h2>
              
              <div className="w-16 h-1 bg-blue-600 rounded-full my-1"></div>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl font-medium leading-relaxed">
                I'm open to opportunities where I can contribute across frontend, backend, APIs, databases, and modern application development.
              </p>

              <div className="px-4 py-2 rounded-xl bg-blue-50/80 border border-blue-200/80 text-sm font-semibold text-blue-700 mt-2">
                Interested in Full Stack Developer and Software Developer opportunities.
              </div>
            </div>

            {/* Contact Channels Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-left">
              
              <a
                href={`mailto:${links.rawEmail}`}
                className="flex flex-col p-5 bg-slate-50 border border-slate-200/90 rounded-2xl hover:border-blue-400 hover:bg-blue-50/40 transition-all group"
              >
                <div className="p-3 rounded-xl bg-blue-100/80 text-blue-700 w-fit mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Email</span>
                <span className="text-sm font-bold text-slate-900 break-all">{links.rawEmail}</span>
              </a>

              <a
                href={`tel:${links.phone.replace(/\s+/g, '')}`}
                className="flex flex-col p-5 bg-slate-50 border border-slate-200/90 rounded-2xl hover:border-blue-400 hover:bg-blue-50/40 transition-all group"
              >
                <div className="p-3 rounded-xl bg-blue-100/80 text-blue-700 w-fit mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Phone</span>
                <span className="text-sm font-bold text-slate-900">{links.phone}</span>
              </a>

              <div className="flex flex-col p-5 bg-slate-50 border border-slate-200/90 rounded-2xl">
                <div className="p-3 rounded-xl bg-slate-200/80 text-slate-700 w-fit mb-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Location</span>
                <span className="text-sm font-bold text-slate-900">{links.location}</span>
              </div>

            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-6 border-t border-slate-100">
              <a
                href={`mailto:${links.rawEmail}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-500/20 active:scale-[0.99]"
              >
                <Mail className="w-4 h-4" />
                <span>EMAIL ME</span>
              </a>

              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all shadow-2xs active:scale-[0.99]"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GITHUB</span>
              </a>

              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all shadow-2xs active:scale-[0.99]"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LINKEDIN</span>
              </a>

              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100/80 rounded-xl transition-all shadow-2xs active:scale-[0.99]"
              >
                <FileText className="w-4 h-4" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
