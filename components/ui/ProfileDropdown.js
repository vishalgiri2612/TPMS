"use client";
import React, { useState } from 'react';
import { ChevronDown, User, Settings, LogOut } from 'lucide-react';

export function ProfileDropdown({ onNavigate }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative pl-2 border-l border-slate-200/80">
      <button 
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 p-1 hover:bg-slate-100 rounded-xl transition-colors"
      >
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center ring-2 ring-slate-100">
            RS
          </div>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-xs font-bold text-slate-900 leading-none">Ramadhir S.</p>
          <p className="text-[10px] text-slate-500 leading-none mt-1">Administrator</p>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 animate-fade-in">
          <div className="px-4 py-2 border-b border-slate-100">
            <p className="text-xs font-bold text-slate-900">Ramadhir Singh</p>
            <p className="text-[11px] text-slate-500 truncate">ramadhir.singh@tpms.enterprise.io</p>
          </div>
          <div className="py-1">
            <button 
              onClick={() => { setOpen(false); if(onNavigate) onNavigate('profile'); }}
              className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <User className="w-4 h-4 text-slate-400" /> My Profile
            </button>
            <button 
              onClick={() => { setOpen(false); if(onNavigate) onNavigate('settings'); }}
              className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Settings className="w-4 h-4 text-slate-400" /> Account Settings
            </button>
          </div>
          <div className="pt-1 border-t border-slate-100">
            <button 
              onClick={() => { setOpen(false); if(onNavigate) onNavigate('login'); }}
              className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 text-red-500" /> Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
