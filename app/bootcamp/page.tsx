import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Code2, Sparkles, MonitorPlay, 
  Palette, PenTool, Megaphone, 
  Calendar, ArrowLeft, MessageCircle, 
  Rocket, CheckCircle2, MapPin, Phone
} from 'lucide-react';

export default function BootcampPage() {
  const neoBlueText = "text-[#0066FF]";
  const neoBlueBg = "bg-[#0066FF]";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-[#0066FF] selection:text-white">
      
      {/* Minimal Dark Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-white/5">
        <Link href="/" className="flex items-center space-x-2 text-white hover:text-[#0066FF] transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium text-sm">Back to Hub</span>
        </Link>
        <div className="flex items-center space-x-2">
          <Image 
            src="/cyberspacelogo.jpg" 
            alt="Cyber Space Hub Logo" 
            width={32} 
            height={32} 
            className="object-contain rounded"
          />
        </div>
      </nav>

      {/* Dark Hero Section with Image */}
      <header className="px-8 py-16 md:py-24 max-w-7xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider uppercase mb-8">
          <Rocket className="w-4 h-4 mr-2" /> Secondary School Grads
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight text-white mb-6">
          Upgrade your future. <br className="hidden md:block" />
          <span className={neoBlueText}>Learn to build it.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          Don't just scroll through the internet, create it. Join our intensive 6-week tech bootcamp tailored specifically for fresh secondary school graduates.
        </p>
        
        <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-12 shadow-lg">
          <div className="flex items-center text-white font-semibold px-4">
            <Calendar className={`w-5 h-5 mr-2 ${neoBlueText}`} />
            Starts July 7th
          </div>
          <div className="w-px h-8 bg-slate-800"></div>
          <div className="flex items-center text-white font-semibold px-4">
            6 Weeks Intensive
          </div>
        </div>

        {/* Feature Training Image Area */}
        <div className="w-full max-w-5xl mx-auto h-[300px] md:h-[500px] relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800 group">
          <div className={`absolute inset-0 ${neoBlueBg} mix-blend-overlay opacity-20 z-10 pointer-events-none`}></div>
          <Image 
            src="/bootcamp-training.jpg" /* Update this with your actual image name */
            alt="Students at Cyber Space Hub Training"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            priority
          />
        </div>
      </header>

      {/* The Tracks Section */}
      <section className="py-20 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Choose Your Path</h2>
            <p className="text-slate-400">Two highly specialized tracks designed to turn beginners into professionals.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            {/* Track A: The Builders */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-[#0066FF]/50 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#0066FF] opacity-5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:opacity-10 transition-opacity"></div>
              
              <div className="inline-block px-4 py-1.5 rounded-full bg-slate-800 text-white text-sm font-bold tracking-wide uppercase mb-6">
                Track A
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">The Builders</h3>
              <p className="text-slate-400 mb-8 h-12">For the logic-driven minds who want to write code, build software, and command AI.</p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-slate-300">
                  <MonitorPlay className={`w-6 h-6 mr-4 ${neoBlueText}`} />
                  <span className="font-medium text-white">Website Design</span> (HTML, CSS, UI basics)
                </li>
                <li className="flex items-center text-slate-300">
                  <Code2 className={`w-6 h-6 mr-4 ${neoBlueText}`} />
                  <span className="font-medium text-white">Programming</span> (JavaScript & Logic)
                </li>
                <li className="flex items-center text-slate-300">
                  <Sparkles className={`w-6 h-6 mr-4 ${neoBlueText}`} />
                  <span className="font-medium text-white">AI Tools</span> (Prompt Engineering & Automation)
                </li>
              </ul>
            </div>

            {/* Track B: The Creators */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500 opacity-5 rounded-full blur-3xl -ml-20 -mt-20 group-hover:opacity-10 transition-opacity"></div>
              
              <div className="inline-block px-4 py-1.5 rounded-full bg-slate-800 text-white text-sm font-bold tracking-wide uppercase mb-6">
                Track B
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">The Creators</h3>
              <p className="text-slate-400 mb-8 h-12">For the visionary minds who want to design products, create engaging content, and master digital media.</p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-slate-300">
                  <Palette className="w-6 h-6 mr-4 text-purple-500" />
                  <span className="font-medium text-white">Product Design</span> (Figma, UX/UI)
                </li>
                <li className="flex items-center text-slate-300">
                  <PenTool className="w-6 h-6 mr-4 text-purple-500" />
                  <span className="font-medium text-white">Content Creation</span> (Storytelling & Video)
                </li>
                <li className="flex items-center text-slate-300">
                  <Megaphone className="w-6 h-6 mr-4 text-purple-500" />
                  <span className="font-medium text-white">Digital Marketing</span> (Growth & Strategy)
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-20 max-w-4xl mx-auto px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">Why spend your break with us?</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
            <CheckCircle2 className={`w-8 h-8 mx-auto mb-4 ${neoBlueText}`} />
            <h4 className="text-white font-bold mb-2">Hands-on Projects</h4>
            <p className="text-sm text-slate-400">Stop reading textbooks. Build real portfolios you can show off.</p>
          </div>
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
            <CheckCircle2 className={`w-8 h-8 mx-auto mb-4 ${neoBlueText}`} />
            <h4 className="text-white font-bold mb-2">Premium Facility</h4>
            <p className="text-sm text-slate-400">Learn in a real tech hub with steady power and blazing fast internet.</p>
          </div>
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
            <CheckCircle2 className={`w-8 h-8 mx-auto mb-4 ${neoBlueText}`} />
            <h4 className="text-white font-bold mb-2">Expert Mentorship</h4>
            <p className="text-sm text-slate-400">Be guided by professionals who actually work in the global tech industry.</p>
          </div>
        </div>
      </section>

      {/* Bottom CTA (Call to Action) Section */}
      <section className="py-20 px-8 relative overflow-hidden">
        <div className={`absolute inset-0 ${neoBlueBg} opacity-10`}></div>
        <div className="max-w-3xl mx-auto text-center relative z-10 bg-slate-900 border border-slate-700 p-10 md:p-16 rounded-3xl shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Spots are highly limited.</h2>
          <p className="text-lg text-slate-400 mb-10">
            Secure your seat for the July 7th cohort. Click below to message us directly on WhatsApp for pricing, schedule details, and registration.
          </p>
          <a 
            href="https://wa.me/2348034577720?text=Hi! I am interested in the Secondary School Tech Bootcamp starting July 7th." 
            target="_blank"
            className="inline-flex items-center justify-center w-full sm:w-auto px-10 py-5 bg-[#25D366] text-white text-lg font-bold rounded-full hover:bg-[#20bd5a] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            <MessageCircle className="w-6 h-6 mr-3" />
            Register via WhatsApp
          </a>
          <p className="mt-6 text-sm text-slate-500">Parents/Guardians can also use this link to make inquiries.</p>
        </div>
      </section>

      {/* Bootcamp Specific Footer */}
      <footer className="bg-slate-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8 flex flex-col items-center text-center gap-8">
          
          <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 text-slate-400">
            {/* Address Block */}
            <div className="flex flex-col items-center max-w-xs">
              <div className={`w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 text-[#0066FF]`}>
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="text-white font-bold mb-2">Location</h4>
              <p className="text-sm leading-relaxed">
                Suite 25 & 26 Retsat Plaza<br />
                Opposite New Government House<br />
                Rayfield, Jos, Plateau State, Nigeria
              </p>
            </div>

            {/* Phone Block */}
            <div className="flex flex-col items-center max-w-xs">
              <div className={`w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 text-[#0066FF]`}>
                <Phone className="w-5 h-5" />
              </div>
              <h4 className="text-white font-bold mb-2">Call Us</h4>
              <p className="text-sm flex flex-col gap-1">
                <a href="tel:+2348034577720" className="hover:text-white transition-colors">0803 457 7720</a>
                <a href="tel:09032772630" className="hover:text-white transition-colors">0903 277 2630</a>
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-900 w-full flex justify-center items-center opacity-50">
            <Image 
              src="/cyberspacelogo.jpg" 
              alt="Cyber Space Hub Logo" 
              width={24} 
              height={24} 
              className="object-contain rounded grayscale mr-2"
            />
            <span className="text-sm font-medium">Cyber Space Hub</span>
          </div>

        </div>
      </footer>
    </div>
  );
}