"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/dist/client/link';
const PrintlyPremium = () => {
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#fafafa] text-slate-900 font-sans selection:bg-[#0f392b] selection:text-white dark:bg-[#050f0a] dark:text-slate-100 transition-colors duration-500">
      
      {/* Inject Fonts & Custom Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Newsreader:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
        
        .font-serif { fontFamily: 'Newsreader', serif; }
        .font-sans { fontFamily: 'Inter', sans-serif; }
        
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        .animate-enter {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
      `}</style>

      {/* Navigation */}
      <header 
        className={`fixed top-0 z-50 w-full transition-all duration-500 border-b ${
          scrolled 
            ? 'bg-white/80 border-gray-200/50 backdrop-blur-xl dark:bg-[#050f0a]/80 dark:border-white/5 py-4' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 bg-[#0f392b] text-white rounded-lg flex items-center justify-center shadow-lg shadow-[#0f392b]/20 transition-transform group-hover:scale-105">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            </div>
            <span className="text-2xl font-semibold tracking-tight text-[#0f392b] dark:text-white font-serif italic">Printly.</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "How it Works", href: "/working" },
              { label: "Pricing", href: "/pricing" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#0f392b] dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>


          <div className="flex items-center gap-4">
            <Link href="/upload">
            <button className="rounded-full bg-[#0f392b] text-white px-6 py-2.5 text-sm font-medium hover:bg-[#164d3a] hover:shadow-lg hover:shadow-[#0f392b]/20 transition-all active:scale-95 dark:shadow-none">
              Upload PDF
            </button>
          </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <div className="flex flex-col gap-8 z-10">
              <div className="animate-enter">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8f5e9] border border-[#0f392b]/10 text-[#0f392b] text-xs font-bold tracking-widest uppercase mb-6 dark:bg-white/5 dark:text-emerald-400 dark:border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0f392b] dark:bg-emerald-400"></span>
                  Raspberry Pi Powered
                </span>
                <h1 className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] tracking-tight text-[#0f392b] dark:text-white">
                  Smart printing for <br/> <span className="italic opacity-80">modern spaces.</span>
                </h1>
              </div>
              
              <p className="animate-enter delay-100 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed font-light">
                Turn any printer into a secure, cashless kiosk. Upload, edit, and pay online—no USBs, no emails, no hassle.
              </p>
              
              <div className="animate-enter delay-200 flex flex-col sm:flex-row gap-4">
                <button className="h-14 px-8 rounded-xl bg-[#0f392b] text-white text-base font-semibold shadow-xl shadow-[#0f392b]/20 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#0f392b]/30 transition-all duration-300 flex items-center justify-center gap-2 group">
                  Start Printing
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
              </div>
            </div>

            {/* Right Image / Visual */}
            <div className="relative animate-enter delay-300">
              {/* Abstract decorative blob */}
              <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-[#dcfce7] rounded-full blur-[100px] opacity-60 mix-blend-multiply dark:opacity-10 dark:bg-[#0f392b] pointer-events-none"></div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#0f392b]/10 border border-gray-100 dark:border-white/10 dark:shadow-none bg-white dark:bg-white/5 group">
                 {/* Visual of the Printly concept */}
                <div className="aspect-[4/3] bg-gray-100 dark:bg-[#0a1610] relative overflow-hidden">
                    <Image 
                        src="https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
                        alt="Modern Kiosk" 
                        className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                        width={600}
                        height={450}
                    />
                    {/* Glass Overlay Card: Simulating the Pi Process */}
                    <div className="absolute bottom-6 left-6 right-6 p-6 rounded-xl bg-white/90 backdrop-blur-md border border-white/40 shadow-lg dark:bg-[#0f392b]/90 dark:border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#0f392b] flex items-center justify-center text-white relative">
                                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
                                     <div className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-[#0f392b] dark:text-white">Print Token Verified</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-300">Sending to Raspberry Pi Server...</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[#0f392b] font-bold dark:text-emerald-400 text-sm">PAID</span>
                            </div>
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden dark:bg-black/20">
                            <div className="h-full bg-[#0f392b] w-[75%] rounded-full dark:bg-emerald-400 animate-pulse"></div>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-y border-gray-100 dark:border-white/5 bg-white dark:bg-[#0a1610]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-white/10">
              {[
                { label: 'Payment Security', value: '100%', sub: 'UPI & Token Locked' },
                { label: 'Format Support', value: 'Any Device', sub: 'PDF, Word, Mobile' },
                { label: 'Hardware Hassle', value: 'Zero', sub: 'No USBs or Drivers' },
              ].map((stat, i) => (
                <div key={i} className="py-8 md:py-0 md:px-12 flex flex-col items-center md:items-start gap-1 group cursor-default">
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-4xl font-serif font-medium text-[#0f392b] dark:text-white group-hover:scale-105 transition-transform origin-left">{stat.value}</h3>
                  </div>
                  <p className="text-sm text-[#1a523f] dark:text-emerald-500 font-medium bg-[#e8f5e9] dark:bg-emerald-500/10 px-2 py-0.5 rounded mt-1">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto flex flex-col gap-16">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif text-[#0f392b] dark:text-white mb-6">Hardware meets Cloud.</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Traditional printing is messy and manual. Printly solves this with an Edge + Cloud architecture that makes printing as easy as sending a text.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[600px]">
              
              {/* Large Feature Card: Raspberry Pi Logic */}
              <div className="md:col-span-2 md:row-span-2 rounded-3xl bg-[#f4f7f5] dark:bg-[#0d1f18] p-10 flex flex-col justify-between relative overflow-hidden group border border-transparent hover:border-[#0f392b]/10 transition-colors">
                <div className="relative z-10 max-w-md">
                   <div className="w-12 h-12 rounded-xl bg-[#0f392b] flex items-center justify-center text-white mb-6">
                      {/* Chip Icon */}
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
                   </div>
                   <h3 className="text-3xl font-serif text-[#0f392b] dark:text-white mb-4">Raspberry Pi Edge Server</h3>
                   <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                     The printer is connected to a secure Raspberry Pi kiosk, not a public PC. 
                     The Pi acts as a gatekeeper: it only accepts print jobs that have a valid, paid token from our cloud server. No payment, no print.
                   </p>
                </div>
                {/* Abstract Visual */}
                <div className="absolute right-0 bottom-0 w-64 h-64 bg-linear-to-tl from-[#d1fae5] to-transparent rounded-tl-full opacity-50 dark:from-[#0f392b] dark:to-transparent"></div>
                <Image src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      className="absolute -right-20 top-20 w-80 h-auto rounded-xl shadow-2xl opacity-80 group-hover:scale-105 group-hover:-translate-x-2 transition-transform duration-500" 
                      alt="Electronics" 
                      width={320}
                      height={240}/>
              </div>

              {/* Smaller Feature 1: Editing */}
              <div className="rounded-3xl bg-[#fff] border border-gray-100 dark:bg-[#0a1610] dark:border-white/10 p-8 flex flex-col gap-4 hover:shadow-xl hover:shadow-[#0f392b]/5 transition-shadow">
                <div className="w-10 h-10 rounded-full bg-[#e8f5e9] dark:bg-white/10 flex items-center justify-center text-[#0f392b] dark:text-emerald-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                </div>
                <h4 className="text-xl font-bold text-[#0f392b] dark:text-white">Built-in PDF Studio</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Extract pages, convert Word to PDF, and preview your layout directly in the browser. No external software needed.
                </p>
              </div>

              {/* Smaller Feature 2: Security */}
              <div className="rounded-3xl bg-[#0f392b] p-8 flex flex-col gap-4 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full transition-transform group-hover:scale-150 duration-700"></div>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </div>
                <h4 className="text-xl font-bold">Payment Locked</h4>
                <p className="text-sm text-white/70 leading-relaxed">
                  Automatic price calculation per page. Payment is verified on the backend before the printer ever wakes up.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="relative rounded-[2.5rem] bg-[#0f392b] overflow-hidden px-6 py-20 md:px-20 text-center">
              {/* Background Glows */}
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 flex flex-col items-center gap-8">
                <h2 className="text-4xl md:text-6xl font-serif text-white max-w-3xl leading-tight">
                  Modernize your campus <br/> printing infrastructure.
                </h2>
                <p className="text-white/70 text-lg max-w-xl font-light">
                  Perfect for colleges, libraries, hostels, and cafes. Deployment is as simple as plugging in a Raspberry Pi.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <Link href="/upload">
                    <button className="h-14 px-10 rounded-full border border-white/20 bg-white text-[#0f392b] text-lg font-medium hover:bg-white/10 transition-colors">
                      Upload File Now
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-white/5 py-16 px-6 bg-white dark:bg-[#050f0a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-[#0f392b] text-white rounded flex items-center justify-center">
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
             </div>
             <span className="text-xl font-serif font-semibold text-[#0f392b] dark:text-white">Printly.</span>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-slate-500">
             <a href="#" className="hover:text-[#0f392b] transition-colors">Kiosk Locations</a>
             <a href="#" className="hover:text-[#0f392b] transition-colors">Pricing</a>
             <a href="#" className="hover:text-[#0f392b] transition-colors">Support</a>
             <a href="#" className="hover:text-[#0f392b] transition-colors">Login</a>
          </div>

          <p className="text-sm text-slate-400">© 2024 Printly Technologies Inc.</p>
        </div>
      </footer>
    </div>
  );
};

export default PrintlyPremium;