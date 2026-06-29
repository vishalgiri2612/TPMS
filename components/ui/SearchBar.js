"use client";
import React, { useState } from 'react';
import { Search } from 'lucide-react';

export function SearchBar({ onSearch }) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <div 
        onClick={() => setOpenModal(true)}
        className="w-full flex items-center justify-between px-4 py-2 bg-slate-100/80 hover:bg-slate-100 border border-slate-200/70 rounded-xl text-slate-400 cursor-pointer transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <Search className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-normal">Search suppliers, dealers, shipments...</span>
        </div>
        <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold text-slate-500 bg-white rounded-md border border-slate-200 shadow-2xs">
          Ctrl K
        </kbd>
      </div>

      {openModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-slate-900/40 backdrop-blur-sm px-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-fade-in">
            <div className="flex items-center px-4 py-3.5 border-b border-slate-100">
              <Search className="w-5 h-5 text-slate-400 shrink-0 mr-3" />
              <input 
                type="text" 
                placeholder="Type query to filter..." 
                className="w-full text-sm outline-none placeholder:text-slate-400 text-slate-800 font-medium"
                autoFocus
              />
              <button 
                onClick={() => setOpenModal(false)}
                className="text-xs font-semibold text-slate-400 hover:text-slate-600 bg-slate-100 px-2 py-1 rounded-lg"
              >
                ESC
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
