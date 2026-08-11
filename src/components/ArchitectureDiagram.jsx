import React, { useState } from 'react';
import { architectureFlow } from '../data/portfolio';
import { 
  User, 
  Layout, 
  ArrowLeftRight, 
  Server, 
  Database, 
  Box, 
  GitBranch, 
  Cloud,
  ChevronRight,
  Info
} from 'lucide-react';

const iconMap = {
  User: User,
  Layout: Layout,
  ArrowLeftRight: ArrowLeftRight,
  Server: Server,
  Database: Database,
  Box: Box,
  GitBranch: GitBranch,
  Cloud: Cloud
};

const layerDetails = {
  "01": "User triggers actions through modern web or mobile browsers via clean responsive UI components.",
  "02": "React.js manages application state, client side routing, reusable UI components, and dynamic renders.",
  "03": "RESTful HTTP endpoints & WebSocket channels handle payload delivery, authentication headers, and JSON formats.",
  "04": "Node.js & Express.js process application business logic, JWT validation, request sanitization, and controllers.",
  "05": "MongoDB & MongoDB Atlas manage document schemas, CRUD operations, indexing, and data persistence.",
  "06": "Docker isolates frontend & backend micro-services into reproducible, environment-agnostic containers.",
  "07": "GitHub Actions automate linting, unit testing, image builds, and integration workflows on every commit.",
  "08": "Azure & Cloud platforms host containerized application instances with high availability and public access."
};

export default function ArchitectureDiagram() {
  const [selectedStep, setSelectedStep] = useState("02");

  return (
    <section id="architecture" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            System Request Lifecycle
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            From Interface to Infrastructure
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 max-w-3xl">
            Click any layer in the interactive request path below to explore how data flows seamlessly across Manish's end-to-end full stack architecture.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mt-4"></div>
        </div>

        {/* Architecture Pipeline Grid / Flow */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          
          {/* Top Diagram Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-8">
            {architectureFlow.map((item, index) => {
              const Icon = iconMap[item.icon] || Layout;
              const isSelected = selectedStep === item.step;
              const isCoreStack = index >= 1 && index <= 4;

              return (
                <div key={item.step} className="flex flex-col items-center">
                  
                  {/* Step Box */}
                  <button
                    onClick={() => setSelectedStep(item.step)}
                    className={`w-full p-3.5 rounded-xl border text-center transition-all duration-200 flex flex-col items-center gap-2 focus:outline-hidden ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105 z-10'
                        : isCoreStack
                          ? 'bg-white text-slate-800 border-blue-200 hover:border-blue-400 hover:bg-blue-50/50'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                      isSelected
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {item.step}
                    </span>

                    <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : isCoreStack ? 'text-blue-600' : 'text-slate-600'}`} />

                    <div className="flex flex-col items-center">
                      <span className="text-xs font-bold leading-tight uppercase tracking-tight">
                        {item.label}
                      </span>
                    </div>
                  </button>

                  {/* Flow Arrow (Mobile / Desktop indicator) */}
                  {index < architectureFlow.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center my-2 text-slate-400">
                      {/* Subtly connected */}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Flow Connector Line (Desktop) */}
          <div className="hidden lg:flex items-center justify-between px-8 mb-8 relative">
            <div className="absolute left-10 right-10 h-0.5 bg-slate-200 -z-0"></div>
            <div 
              className="h-1 bg-blue-600 rounded-full transition-all duration-300 z-0"
              style={{
                width: `${((parseInt(selectedStep) - 1) / (architectureFlow.length - 1)) * 100}%`
              }}
            ></div>
          </div>

          {/* Detailed Selected Layer Card */}
          {selectedStep && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center font-bold">
                    {selectedStep}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Layer {selectedStep}: {architectureFlow.find(s => s.step === selectedStep)?.label}
                    </h3>
                    <p className="text-xs text-blue-600 font-semibold">
                      {architectureFlow.find(s => s.step === selectedStep)?.detail}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <Info className="w-4 h-4 text-blue-600" />
                  <span>Click any step box above to inspect layer dynamics</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                {layerDetails[selectedStep]}
              </p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
