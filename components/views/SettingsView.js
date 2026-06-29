"use client";
import React, { useState } from 'react';
import { 
  Sliders, 
  Building, 
  Palette, 
  Globe, 
  Bell, 
  Shield, 
  Key, 
  Lock, 
  Eye, 
  Database, 
  Check, 
  RefreshCw, 
  Smartphone, 
  Laptop, 
  Server,
  CloudUpload,
  Layers,
  Sparkles
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export default function SettingsView() {
  const [activeTab, setActiveTab] = useState('general');
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Sliders },
    { id: 'company', label: 'Company Profile', icon: Building },
    { id: 'branding', label: 'Branding & Theme', icon: Palette },
    { id: 'language', label: 'Language & Locale', icon: Globe },
    { id: 'notifications', label: 'Notifications Preferences', icon: Bell },
    { id: 'security', label: 'Security & Passwords', icon: Shield },
    { id: 'sessions', label: 'Session Management', icon: Smartphone },
    { id: 'privacy', label: 'Privacy & Retention', icon: Lock },
    { id: 'integrations', label: 'API & Integrations', icon: Key },
    { id: 'backups', label: 'Backup & Cloud', icon: Database },
  ];

  const handleSave = (e) => {
    if (e) e.preventDefault();
    triggerToast('Settings configuration saved successfully!');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Enterprise Platform Settings</h1>
        <p className="text-xs text-slate-500 mt-1">Manage global corporate parameters, API keys, security enforcement, and cloud backups.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Navigation Sidebar Tabs */}
        <Card className="p-3 space-y-1 h-fit md:col-span-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all text-left ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </Card>

        {/* Reusable Settings Content Area */}
        <Card className="p-6 md:p-8 md:col-span-3 space-y-6">
          <form onSubmit={handleSave} className="space-y-6">
            
            {/* 1. General Settings */}
            {activeTab === 'general' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">General Platform Configuration</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">System Environment Title</label>
                    <input type="text" defaultValue="NexusTPMS Production Suite v4.2" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Primary Operational Timezone</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold">
                      <option>(UTC-05:00) Eastern Time (US & Canada)</option>
                      <option>(UTC+00:00) London, Dublin</option>
                      <option>(UTC+05:30) Mumbai, New Delhi</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Company Information */}
            {activeTab === 'company' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Corporate Legal Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Legal Company Title</label>
                    <input type="text" defaultValue="Nexus Global Logistics Inc." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Tax ID / GSTIN</label>
                    <input type="text" defaultValue="27AAAAA0000A1Z5" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" />
                  </div>
                </div>
              </div>
            )}

            {/* 3. Branding & Appearance */}
            {activeTab === 'branding' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Branding & Portal Appearance</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Brand Accent Color</label>
                    <div className="flex gap-3">
                      {['#2563EB', '#4F46E5', '#059669', '#7C3AED', '#0F172A'].map((c) => (
                        <div key={c} style={{ backgroundColor: c }} className="w-8 h-8 rounded-xl cursor-pointer ring-2 ring-slate-200 hover:scale-105 transition-transform" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Language & Locale */}
            {activeTab === 'language' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Language & Localisation</h3>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Default Interface Language</label>
                  <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold">
                    <option>English (US)</option>
                    <option>Español</option>
                    <option>Français</option>
                  </select>
                </div>
              </div>
            )}

            {/* 5. Notifications Preferences */}
            {activeTab === 'notifications' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Automated Notification Matrix</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <div><p className="font-bold text-slate-900">Email Alerts for Urgent Shipments</p><p className="text-[11px] text-slate-500">Receive instant email updates for delayed freight.</p></div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600 rounded" />
                  </div>
                </div>
              </div>
            )}

            {/* 6. Security & Password */}
            {activeTab === 'security' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Security & Password Policies</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block font-semibold text-slate-700 mb-1">Current Password</label><input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" /></div>
                    <div><label className="block font-semibold text-slate-700 mb-1">New Password</label><input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" /></div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <div><p className="font-bold text-slate-900">Enforce TOTP 2FA</p><p className="text-[11px] text-slate-500">Require mobile authenticator codes on login.</p></div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600 rounded" />
                  </div>
                </div>
              </div>
            )}

            {/* 7. Session Management */}
            {activeTab === 'sessions' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Active Device Sessions</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <Laptop className="w-5 h-5 text-blue-600" />
                      <div><p className="font-bold text-slate-900">Chrome on Windows 11 (This Device)</p><p className="text-[10px] text-slate-400">Chicago, US • Active Now</p></div>
                    </div>
                    <Badge variant="success">Current</Badge>
                  </div>
                </div>
              </div>
            )}

            {/* 8. Privacy */}
            {activeTab === 'privacy' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Privacy & Retention Policy</h3>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Audit Log Retention Period</label>
                  <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold">
                    <option>365 Days (1 Year)</option>
                    <option>730 Days (2 Years)</option>
                  </select>
                </div>
              </div>
            )}

            {/* 9. Integrations & API Settings (UI Only) */}
            {activeTab === 'integrations' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">API & Webhook Integrations (UI Only)</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Production API Token</label>
                    <div className="flex gap-2">
                      <input type="text" readOnly defaultValue="nx_live_9982a17b04e8432a10c89" className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl font-mono" />
                      <Button type="button" onClick={() => triggerToast('New API secret key generated.')} variant="outline" size="sm">Regenerate</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 10. Backup Settings */}
            {activeTab === 'backups' && (
              <div className="space-y-6 text-xs">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Automated Cloud Backups</h3>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-center">
                  <div><p className="font-bold text-slate-900">Automatic Daily Snapshots</p><p className="text-[10px] text-slate-400">Last backup: Today at 03:00 AM</p></div>
                  <Button type="button" onClick={() => triggerToast('Manual cloud backup snapshot initialized...')} size="sm" className="gap-1.5">
                    <CloudUpload className="w-4 h-4" /> Backup Now
                  </Button>
                </div>
              </div>
            )}

            {/* Submit Bar */}
            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <Button type="submit" size="sm" className="shadow-lg shadow-blue-600/30">
                Save Settings Configuration
              </Button>
            </div>

          </form>
        </Card>
      </div>
    </div>
  );
}
