"use client";
import React from 'react';

const HowItWorks = () => {
  return (
    <div className="min-h-screen w-full bg-[#fafafa] text-slate-900 font-sans dark:bg-[#050f0a] dark:text-slate-100 selection:bg-[#0f392b] selection:text-white">
       {/* Shared Styles */}
       <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Newsreader:ital,wght@0,400;0,600;0,700;1,400&display=swap');
        .font-serif { fontFamily: 'Newsreader', serif; }
        .font-sans { fontFamily: 'Inter', sans-serif; }
      `}</style>

      {/* Header (Simplified) */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 px-6 dark:bg-[#050f0a]/80 dark:border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl font-serif font-bold text-[#0f392b] dark:text-white italic">Printly.</div>
          <button className="text-sm font-medium hover:text-[#0f392b] transition-colors">Back to Home</button>
        </div>
      </header>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-serif text-[#0f392b] dark:text-white mb-6">
            From Cloud to Kiosk.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            A secure, end-to-end workflow designed to protect your data while ensuring reliability on affordable hardware.
          </p>
        </div>

        {/* The Workflow Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 dark:bg-white/10 hidden md:block"></div>
            
            {/* Step 1: Upload */}
            <div className="relative flex flex-col md:flex-row items-center gap-10 mb-20 md:mb-32 group">
               <div className="w-full md:w-1/2 flex justify-start md:justify-end text-right">
                  <div className="max-w-sm text-left md:text-right">
                    <h3 className="text-2xl font-serif text-[#0f392b] dark:text-white mb-2">1. Upload & Edit</h3>
                    <p className="text-slate-600 dark:text-slate-400">Users upload PDF or Word files to our secure cloud server. Page extraction and format conversion happen here, keeping the heavy lifting off the kiosk.</p>
                  </div>
               </div>
               <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0f392b] text-white flex items-center justify-center z-10 shadow-xl shadow-[#0f392b]/20">
                  <span className="font-bold">1</span>
               </div>
               <div className="w-full md:w-1/2 pl-16 md:pl-0">
                  <div className="bg-white dark:bg-[#0d1f18] p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg group-hover:-translate-y-2 transition-transform duration-500">
                    {/* Mockup UI */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded bg-red-100 flex items-center justify-center text-red-600 font-bold text-xs">PDF</div>
                        <div className="h-2 w-24 bg-gray-200 rounded"></div>
                    </div>
                    <div className="flex gap-2">
                        <div className="h-8 w-8 rounded bg-gray-100"></div>
                        <div className="h-8 w-8 rounded bg-gray-100"></div>
                        <div className="h-8 w-8 rounded bg-gray-100"></div>
                    </div>
                  </div>
               </div>
            </div>

            {/* Step 2: Payment Token */}
            <div className="relative flex flex-col md:flex-row-reverse items-center gap-10 mb-20 md:mb-32 group">
               <div className="w-full md:w-1/2 flex justify-start text-left">
                  <div className="max-w-sm">
                    <h3 className="text-2xl font-serif text-[#0f392b] dark:text-white mb-2">2. Token Generation</h3>
                    <p className="text-slate-600 dark:text-slate-400">Once payment (UPI/Card) is verified, the server generates a cryptographically secure, short-lived print token. This token is the &quot;key&quot; to the physical printer.</p>
                  </div>
               </div>
               <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-2 border-[#0f392b] text-[#0f392b] flex items-center justify-center z-10">
                  <span className="font-bold">2</span>
               </div>
               <div className="w-full md:w-1/2 pl-16 md:pl-0 flex justify-end">
                  <div className="bg-[#0f392b] p-6 rounded-2xl shadow-xl w-64 text-center group-hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden">
                     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                     <div className="text-white/60 text-xs uppercase tracking-widest mb-2">Secure Token</div>
                     <div className="text-white text-xl font-mono tracking-widest">A7X-99B</div>
                  </div>
               </div>
            </div>

             {/* Step 3: The Edge (Raspberry Pi) */}
             <div className="relative flex flex-col md:flex-row items-center gap-10 group">
               <div className="w-full md:w-1/2 flex justify-start md:justify-end text-right">
                  <div className="max-w-sm text-left md:text-right">
                    <h3 className="text-2xl font-serif text-[#0f392b] dark:text-white mb-2">3. The Edge Kiosk</h3>
                    <p className="text-slate-600 dark:text-slate-400">The Raspberry Pi polls for the valid token. It downloads the file securely, sends raw data to the printer via CUPS, and instantly deletes the local copy.</p>
                  </div>
               </div>
               <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0f392b] text-white flex items-center justify-center z-10 shadow-xl shadow-[#0f392b]/20">
                  <span className="font-bold">3</span>
               </div>
               <div className="w-full md:w-1/2 pl-16 md:pl-0">
                   <div className="relative w-full max-w-sm p-6 bg-gray-900 rounded-2xl border border-gray-800 shadow-2xl group-hover:-translate-y-2 transition-transform duration-500">
                      {/* Simple Pi Representation */}
                      <div className="flex justify-between items-center mb-4">
                        <div className="text-green-400 font-mono text-xs">pi@kiosk:~ $</div>
                        <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div><div className="w-2 h-2 rounded-full bg-yellow-500"></div></div>
                      </div>
                      <div className="font-mono text-xs text-gray-400 space-y-1">
                        <p>&gt; verifying_token(A7X)... <span className="text-green-400">OK</span></p>
                        <p>&gt; downloading_job... <span className="text-green-400">100%</span></p>
                        <p>&gt; lp -d HP_LaserJet job.pdf</p>
                        <p>&gt; shred -u job.pdf</p>
                      </div>
                   </div>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HowItWorks;