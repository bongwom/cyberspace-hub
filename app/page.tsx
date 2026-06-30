import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Building2, Mic, MonitorSmartphone, Scale, 
  Briefcase, Mail, MessageCircle, ArrowRight, MapPin 
} from 'lucide-react';

export default function Home() {
  // Brand color hex mapping: Neo Blue
  const neoBlueText = "text-[#0066FF]";
  const neoBlueBg = "bg-[#0066FF]";
  const neoBlueHover = "hover:bg-[#0052CC]";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-[#0066FF] selection:text-white">
      
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-white/5">
        <div className="flex items-center space-x-2">
          <Image 
            src="/cyberspacelogo.jpg" 
            alt="Cyber Space Hub Logo" 
            width={48} 
            height={48} 
            className="object-contain rounded"
          />
          <span className="text-xl font-bold tracking-tight text-white">Cyber Space Hub</span>
        </div>
        <div className="hidden md:flex space-x-8 font-medium text-sm">
          <a href="#services" className="text-slate-300 hover:text-[#0066FF] transition-colors">Services</a>
          <a href="#careers" className="text-slate-300 hover:text-[#0066FF] transition-colors">Careers</a>
        </div>
        <a 
          href="https://wa.me/2349138057172" 
          target="_blank"
          className={`hidden md:flex px-5 py-2.5 ${neoBlueBg} text-white text-sm font-semibold rounded-full ${neoBlueHover} transition-colors`}
        >
          Contact Us
        </a>
      </nav>

      {/* Hero Section */}
      <header className="px-8 py-20 md:py-32 max-w-7xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider uppercase">
            Based in Jos, Nigeria
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-white">
            The nexus of <span className={neoBlueText}>innovation</span> and business.
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto md:mx-0 leading-relaxed">
            More than just a workspace. Cyber Space Hub is your launchpad for digital skills, legal compliance, and startup growth—powered by 24/7 electricity and high-speed fiber internet.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-4">
            <a 
              href="https://wa.me/2349138057172" 
              className={`flex items-center justify-center w-full sm:w-auto px-8 py-4 ${neoBlueBg} text-white font-semibold rounded-full ${neoBlueHover} transition-all`}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat on WhatsApp
            </a>
            <a 
              href="#services" 
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-700 text-white font-semibold rounded-full hover:bg-slate-800 transition-all"
            >
              Explore Services
            </a>
            <Link 
              href="/bootcamp" 
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-semibold rounded-full hover:bg-black transition-all border border-slate-800"
            >
              🔥 View 2026 Tech Bootcamp
            </Link>
          </div>
        </div>
        
        {/* Real Image Area */}
        <div className="md:w-1/2 w-full h-[400px] relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
          <div className={`absolute inset-0 ${neoBlueBg} mix-blend-overlay opacity-20 z-10 pointer-events-none`}></div>
          <Image 
            src="/cyberspacehero.jpg" 
            alt="Cyber Space Hub Workspace in Jos"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
            priority
          />
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Everything you need to scale.</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">From premium physical infrastructure to top-tier legal advisory, we handle the friction so you can focus on building.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[#0066FF]/50 transition-colors group">
              <div className={`w-12 h-12 ${neoBlueBg} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Premium Workspace</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">Coworking spaces and executive meeting rooms backed by guaranteed steady electricity and high-speed internet.</p>
            </div>

            {/* Service 2 */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[#0066FF]/50 transition-colors group">
              <div className={`w-12 h-12 ${neoBlueBg} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                <MonitorSmartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">ICT Hub & Advisory</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">Digital skills training, startup incubation, and expert advisory to take your tech ideas from zero to one.</p>
            </div>

            {/* Service 3 */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[#0066FF]/50 transition-colors group">
              <div className={`w-12 h-12 ${neoBlueBg} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Legal & Compliance</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">Comprehensive legal consulting, CAC company registration, and tax advisory for rock-solid business foundations.</p>
            </div>
            
            {/* Service 4 */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[#0066FF]/50 transition-colors md:col-span-3 flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center gap-6 mb-4 md:mb-0">
                <div className={`w-12 h-12 ${neoBlueBg} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                  <Mic className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1 text-white">State-of-the-Art Podcast Studio</h3>
                  <p className="text-slate-400 text-sm">Professional audio and video recording suites for creators and corporate broadcasting.</p>
                </div>
              </div>
              <a href="https://wa.me/2349138057172" className={`flex items-center font-semibold ${neoBlueText} hover:text-white transition-colors`}>
                Book a Session <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Build the future with us.</h2>
              <p className="text-slate-400">We are actively recruiting passionate professionals to join our growing team in Jos. Send us an email with your CV and we will get back to you. Feel free to checkup more information via our socials.</p>
            </div>
            <a href="mailto:cyberspacehub50@gmail.com" className={`hidden md:flex items-center font-semibold ${neoBlueText} hover:text-white transition-colors mb-2`}>
              Send Open Application <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {/* Career Cards */}
            {['Lawyer', 'On-Air Personality (OAP)', 'Frontdesk Officer', 'IT Personnel', 'Podcaster'].map((role, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-[#0066FF] hover:bg-slate-800/50 transition-all group cursor-pointer flex flex-col items-center text-center">
                <Briefcase className="w-8 h-8 text-slate-500 group-hover:text-[#0066FF] mb-4 transition-colors" />
                <h3 className="font-bold text-sm text-slate-300 group-hover:text-white mb-1">{role}</h3>
                <span className="text-xs text-[#0066FF] opacity-0 group-hover:opacity-100 transition-opacity">Apply Now &rarr;</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-2">
            <Image 
              src="/cyberspacelogo.jpg" 
              alt="Cyber Space Hub Logo" 
              width={32} 
              height={32} 
              className="object-contain rounded grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all"
            />
            <span className="text-slate-500 font-bold tracking-tight">Cyber Space Hub</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <a href="mailto:cyberspacehub50@gmail.com" className="hover:text-white transition-colors flex items-center">
              <Mail className="w-4 h-4 mr-2" /> cyberspacehub50@gmail.com
            </a>
            <a href="https://wa.me/2349138057172" className="hover:text-white transition-colors flex items-center">
              <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
            </a>
            <div className="flex items-center max-w-sm text-center md:text-left">
              <MapPin className="w-8 h-8 mr-2 flex-shrink-0" /> Suite 25 & 26 Retsat Plaza opposite new government house, Rayfield, Jos, Plateau State, Nigeria
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}