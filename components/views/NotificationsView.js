"use client";
import React, { useState } from 'react';
import { 
  Bell, 
  CheckCheck, 
  Filter, 
  ShieldAlert, 
  Truck, 
  Building2, 
  Megaphone, 
  Check, 
  Activity, 
  Clock, 
  AlertTriangle,
  Info,
  SlidersHorizontal
} from 'lucide-react';
import { mockNotifications } from '../../lib/mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { EmptyState } from '../ui/EmptyState';

export default function NotificationsView() {
  const [notificationsList, setNotificationsList] = useState(mockNotifications);
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const handleMarkAllRead = () => {
    setNotificationsList(notificationsList.map(n => ({ ...n, read: true })));
    triggerToast('All notifications marked as read.');
  };

  const toggleReadStatus = (id) => {
    setNotificationsList(notificationsList.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const getCategoryIcon = (type) => {
    switch (type) {
      case 'shipment': return <Truck className="w-4 h-4 text-blue-600" />;
      case 'approval': return <Building2 className="w-4 h-4 text-amber-600" />;
      case 'marketing': return <Megaphone className="w-4 h-4 text-purple-600" />;
      case 'system': return <ShieldAlert className="w-4 h-4 text-red-600" />;
      default: return <Info className="w-4 h-4 text-emerald-600" />;
    }
  };

  const filteredNotifications = notificationsList.filter(n => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Unread') return !n.read;
    if (activeCategory === 'Read') return n.read;
    if (activeCategory === 'System') return n.type === 'system' || n.type === 'security';
    if (activeCategory === 'Approvals') return n.type === 'approval';
    if (activeCategory === 'Shipments') return n.type === 'shipment';
    if (activeCategory === 'Marketing') return n.type === 'marketing';
    return true;
  });

  const unreadCount = notificationsList.filter(n => !n.read).length;

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 1. Command Center Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Notification Command Center</h1>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-xs font-extrabold shadow-sm">
                {unreadCount} New
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">Real-time system operational alerts, approval workflows, and cargo status updates.</p>
        </div>
        <Button onClick={handleMarkAllRead} variant="outline" size="sm" className="gap-2 shrink-0">
          <CheckCheck className="w-4 h-4 text-blue-600" /> Mark All as Read
        </Button>
      </div>

      {/* 2. Category Tabs Bar */}
      <Card className="p-4 flex items-center gap-2 overflow-x-auto">
        <SlidersHorizontal className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
        {['All', 'Unread', 'Read', 'System', 'Approvals', 'Shipments', 'Marketing'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveCategory(tab)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              activeCategory === tab 
                ? 'bg-slate-900 text-white shadow-xs' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            {tab}
          </button>
        ))}
      </Card>

      {/* 3. Notification Feed & Activity Stream */}
      {filteredNotifications.length === 0 ? (
        <EmptyState 
          icon={Bell}
          title="No Notifications Found"
          description="There are no alerts matching your current category filter."
          actionLabel="Show All Notifications"
          onAction={() => setActiveCategory('All')}
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((n) => (
            <Card 
              key={n.id} 
              onClick={() => toggleReadStatus(n.id)}
              className={`p-5 cursor-pointer transition-all flex items-start gap-4 ${
                !n.read 
                  ? 'bg-white border-blue-200/90 shadow-sm ring-1 ring-blue-500/10' 
                  : 'bg-slate-50/60 border-slate-200/70 opacity-80'
              }`}
            >
              <div className="p-3 rounded-2xl bg-slate-100 shrink-0 mt-0.5 shadow-xs">
                {getCategoryIcon(n.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />}
                  </div>
                  <span className="text-[11px] text-slate-400 font-semibold">{n.time}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                <div className="mt-3 flex items-center gap-3 text-[11px] font-medium text-slate-400">
                  <span className="uppercase tracking-wider font-bold text-slate-500">{n.type}</span>
                  <span>•</span>
                  <span className="hover:text-blue-600">{n.read ? 'Click to mark unread' : 'Click to mark read'}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
