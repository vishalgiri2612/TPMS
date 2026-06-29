"use client";
import React, { useState } from 'react';
import { User, Mail, Shield, Key, Camera, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export default function ProfileView() {
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const handleSave = (e, msg) => {
    e.preventDefault();
    triggerToast(msg);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Hero Profile Banner */}
      <Card className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 p-8 text-white shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center gap-6 border-slate-800">
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl bg-blue-600 font-extrabold text-2xl flex items-center justify-center ring-4 ring-white/20 shadow-xl">
            RS
          </div>
          <button 
            onClick={() => triggerToast('Avatar upload dialog initialized.')}
            className="absolute bottom-0 right-0 p-2 bg-white text-slate-900 rounded-xl shadow-lg hover:bg-slate-100 transition-colors"
            title="Upload Photo"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
            <h1 className="text-2xl font-bold tracking-tight">Ramadhir Singh</h1>
            <Badge variant="purple">Super Administrator</Badge>
          </div>
          <p className="text-xs text-slate-300">Executive Office • Global Operations Lead</p>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">ramadhir.singh@tpms.enterprise.io</p>
        </div>
      </Card>

      {/* Profile Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Details */}
        <Card className="p-6 space-y-4">
          <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" /> Personal Information
          </h3>
          <form onSubmit={(e) => handleSave(e, 'Personal information updated successfully.')} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Display Name</label>
              <input type="text" defaultValue="Ramadhir Singh" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold text-slate-800" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Work Email</label>
              <input type="email" defaultValue="ramadhir.singh@tpms.enterprise.io" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold text-slate-800" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
              <input type="text" defaultValue="+1 (555) 019-2834" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold text-slate-800 font-mono" />
            </div>
            <Button type="submit" size="sm" className="w-full shadow-lg shadow-blue-600/30">
              Update Personal Details
            </Button>
          </form>
        </Card>

        {/* Change Password */}
        <Card className="p-6 space-y-4">
          <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <Key className="w-4 h-4 text-blue-600" /> Security & Credentials
          </h3>
          <form onSubmit={(e) => handleSave(e, 'Security credentials updated.')} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Current Password</label>
              <input type="password" defaultValue="••••••••••••" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">New Password</label>
              <input type="password" placeholder="Min 12 characters" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" />
            </div>
            <Button type="submit" variant="secondary" size="sm" className="w-full">
              Update Security Credentials
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
