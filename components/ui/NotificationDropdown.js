"use client";
import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { mockNotifications } from '../../lib/mockData';

export function NotificationDropdown({ onNavigate }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setOpen(!open)}
        className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors relative"
      >
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white animate-pulse" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm">Notifications</h4>
            <button 
              onClick={() => { setOpen(false); if(onNavigate) onNavigate('notifications'); }}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              View All
            </button>
          </div>
          <div className="py-2 space-y-2 max-h-72 overflow-y-auto">
            {mockNotifications.map((n) => (
              <div key={n.id} className="p-2.5 rounded-xl hover:bg-slate-50 transition-colors flex gap-3 text-left">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-600 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-800">{n.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{n.message}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
