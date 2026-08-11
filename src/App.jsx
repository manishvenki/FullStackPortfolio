import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import HowIBuild from './components/HowIBuild';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import EducationCertifications from './components/EducationCertifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section with Stack Visual */}
        <Hero />

        {/* 2. About Section */}
        <About />

        {/* 3. How I Build (Full Stack Engineering Cards) */}
        <HowIBuild />

        {/* 4. Technical Skills */}
        <Skills />

        {/* 5. Featured Projects */}
        <Projects />

        {/* 6. Architecture Diagram (From Interface to Infrastructure) */}
        <ArchitectureDiagram />

        {/* 7. Experience */}
        <Experience />

        {/* 8. Education & Certifications */}
        <EducationCertifications />

        {/* 9. Contact Section & Pre-footer CTA */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
