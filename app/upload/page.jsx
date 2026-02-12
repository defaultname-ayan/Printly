"use client";
import React, { useState } from 'react';

const UploadTools = () => {
  const [activeTab, setActiveTab] = useState('upload'); // upload | tools
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Simulation of file handling
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    setFile({ name: "lecture_notes_final.pdf", size: "4.2 MB", pages: 12 });
    setActiveTab('tools');
  };

  return (
    <div className="min-h-screen w-full bg-[#f3f5f4] text-slate-900 font-sans dark:bg-[#020a06] dark:text-slate-100 selection:bg-[#0f392b] selection:text-white flex flex-col">
       
       <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Newsreader:ital,wght@0,400;0,600;0,700;1,400&display=swap');
        .font-serif { fontFamily: 'Newsreader', serif; }
        .font-sans { fontFamily: 'Inter', sans-serif; }
      `}</style>

      {/* App Header */}
      <header className="h-16 bg-white dark:bg-[#050f0a] border-b border-gray-200 dark:border-white/5 flex items-center justify-between px-6 z-20">
         <div className="flex items-center gap-2">
            <span className="text-xl font-serif font-bold text-[#0f392b] dark:text-white italic">Printly.</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-gray-100 dark:bg-white/10 text-slate-500">Workspace</span>
         </div>
         <div className="flex items-center gap-4">
            <div className="hidden md:flex text-xs text-slate-500">Connected to: <span className="text-[#0f392b] dark:text-green-400 font-medium ml-1">Library_Kiosk_04</span></div>
            <div className="w-8 h-8 rounded-full bg-[#0f392b] text-white flex items-center justify-center text-sm font-serif">JS</div>
         </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* LEFT: Toolbar & Preview */}
        <div className="flex-1 flex flex-col h-full relative">
            
            {/* Tabs */}
            <div className="h-14 border-b border-gray-200 dark:border-white/5 bg-white dark:bg-[#050f0a] flex items-center px-6 gap-6">
                <button 
                    onClick={() => setActiveTab('upload')}
                    className={`h-full text-sm font-medium border-b-2 transition-colors ${activeTab === 'upload' ? 'border-[#0f392b] text-[#0f392b] dark:text-white dark:border-white' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    1. Upload
                </button>
                <button 
                    onClick={() => file && setActiveTab('tools')}
                    disabled={!file}
                    className={`h-full text-sm font-medium border-b-2 transition-colors ${activeTab === 'tools' ? 'border-[#0f392b] text-[#0f392b] dark:text-white dark:border-white' : 'border-transparent text-slate-500'}`}
                >
                    2. PDF Tools
                </button>
            </div>

            {/* Canvas Area */}
            <div className="flex-1 bg-gray-50/50 dark:bg-[#0a1610] p-8 flex items-center justify-center relative">
                
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#0f392b 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                {/* View: Upload State */}
                {activeTab === 'upload' && !file && (
                    <div 
                        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                        onDragLeave={() => setIsDragOver(false)}
                        onDrop={handleDrop}
                        className={`w-full max-w-2xl aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-300 ${isDragOver ? 'border-[#0f392b] bg-[#e8f5e9] scale-[1.02]' : 'border-gray-300 dark:border-white/10 bg-white dark:bg-white/5'}`}
                    >
                        <div className="w-16 h-16 rounded-full bg-[#0f392b]/5 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-[#0f392b] dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                        </div>
                        <h3 className="text-xl font-serif text-slate-800 dark:text-white mb-2">Drop your document here</h3>
                        <p className="text-sm text-slate-500 mb-6">Support for PDF, DOCX, PNG</p>
                        <button onClick={handleDrop} className="px-6 py-2.5 rounded-full bg-[#0f392b] text-white text-sm font-medium shadow-lg hover:bg-[#164d3a] transition-all">Browse Files</button>
                    </div>
                )}

                {/* View: Tools/Preview State */}
                {(activeTab === 'tools' || file) && (
                    <div className="w-full max-w-4xl h-full flex flex-col gap-6">
                        {/* Tool Bar */}
                        <div className="flex flex-wrap gap-2 justify-center">
                             {[
                                {icon: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z", label: "Edit Text"},
                                {icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10", label: "Merge"},
                                {icon: "M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2", label: "Pages"},
                                {icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4", label: "Compress"},
                             ].map((tool, i) => (
                                 <button key={i} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-white/10 rounded-lg shadow-sm border border-gray-100 dark:border-white/5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-[#0f392b] transition-all">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tool.icon} /></svg>
                                    {tool.label}
                                 </button>
                             ))}
                        </div>

                        {/* File Preview Card */}
                        <div className="flex-1 bg-white dark:bg-[#0d1f18] rounded-2xl shadow-xl border border-gray-200 dark:border-white/5 p-8 flex flex-col items-center relative overflow-hidden">
                             <div className="w-full max-w-[500px] h-full bg-white shadow-2xl border border-gray-100 flex flex-col items-center p-8 relative">
                                {/* Simulated Document */}
                                <div className="w-full h-4 bg-gray-200 mb-6 rounded"></div>
                                <div className="w-full space-y-3">
                                    <div className="w-full h-2 bg-gray-100 rounded"></div>
                                    <div className="w-[90%] h-2 bg-gray-100 rounded"></div>
                                    <div className="w-[95%] h-2 bg-gray-100 rounded"></div>
                                    <div className="w-[80%] h-2 bg-gray-100 rounded"></div>
                                </div>
                                <div className="mt-12 w-full space-y-3">
                                    <div className="w-full h-2 bg-gray-100 rounded"></div>
                                    <div className="w-[90%] h-2 bg-gray-100 rounded"></div>
                                </div>
                                {/* Page Number */}
                                <div className="absolute bottom-4 text-xs text-gray-400 font-mono">Page 1 of {file.pages}</div>
                             </div>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* RIGHT: Settings Panel */}
        <div className="w-full md:w-96 bg-white dark:bg-[#050f0a] border-l border-gray-200 dark:border-white/5 flex flex-col">
            <div className="p-6 border-b border-gray-100 dark:border-white/5">
                <h2 className="text-lg font-serif font-bold text-[#0f392b] dark:text-white">Print Settings</h2>
            </div>
            
            <div className="flex-1 p-6 space-y-8 overflow-y-auto">
                {/* Configuration */}
                <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Color Mode</label>
                        <div className="grid grid-cols-2 gap-2">
                            <button className="px-4 py-2 rounded-lg border-2 border-[#0f392b] bg-[#e8f5e9] text-[#0f392b] font-medium text-sm">B&W</button>
                            <button className="px-4 py-2 rounded-lg border border-gray-200 dark:border-white/10 text-slate-500 hover:bg-gray-50 text-sm">Color</button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Copies</label>
                        <div className="flex items-center gap-4">
                            <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50">-</button>
                            <span className="font-mono text-lg font-bold">1</span>
                            <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50">+</button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Range</label>
                        <select className="w-full rounded-lg border-gray-200 dark:border-white/10 dark:bg-white/5 text-sm py-2.5">
                            <option>All Pages (1-{file ? file.pages : '?'})</option>
                            <option>Custom Range</option>
                            <option>Current Page</option>
                        </select>
                    </div>
                </div>

                {/* Cost Breakdown */}
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between text-sm text-slate-500">
                        <span>Pages (B&W)</span>
                        <span>{file ? file.pages : 0} x ₹2.00</span>
                    </div>
                    <div className="flex justify-between text-sm text-slate-500">
                        <span>Processing Fee</span>
                        <span>₹1.00</span>
                    </div>
                    <div className="h-px w-full bg-gray-200 dark:bg-white/10"></div>
                    <div className="flex justify-between items-end">
                        <span className="font-bold text-slate-900 dark:text-white">Total</span>
                        <span className="text-2xl font-serif font-bold text-[#0f392b] dark:text-green-400">
                            ₹{file ? (file.pages * 2 + 1).toFixed(2) : '0.00'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Checkout Action */}
            <div className="p-6 border-t border-gray-100 dark:border-white/5">
                <button 
                    disabled={!file}
                    className="w-full py-4 rounded-xl bg-[#0f392b] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold shadow-xl shadow-[#0f392b]/20 hover:bg-[#164d3a] transition-all flex items-center justify-center gap-2 group"
                >
                    <svg className="w-5 h-5 group-hover:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    <span>Pay & Print</span>
                </button>
                <p className="text-xs text-center text-slate-400 mt-3 flex items-center justify-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    Secured by Pi-Kiosk Token
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default UploadTools;