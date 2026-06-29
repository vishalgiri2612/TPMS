"use client";
import React from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  Store, 
  Megaphone, 
  Truck, 
  FileText, 
  Bell, 
  Settings, 
  User, 
  LogOut, 
  ShieldCheck,
  X,
  Sparkles,
  Users,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, mobileOpen, setMobileOpen, collapsed, setCollapsed }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'suppliers', label: 'Suppliers', icon: Building2, badge: '1.2k' },
    { id: 'dealers', label: 'Dealers', icon: Store },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'shipments', label: 'Shipments', icon: Truck, badge: 'Live' },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: '2' },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'components', label: 'UI Gallery', icon: Sparkles },
  ];

  const sidebarContent = (
    <div className={`flex flex-col h-full bg-[#0F172A] text-slate-300 transition-all duration-300 border-r border-slate-800 select-none ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800/80">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in truncate">
              <h1 className="font-bold text-white text-base tracking-tight leading-none">NexusTPMS</h1>
              <span className="text-[10px] font-medium uppercase tracking-wider text-blue-400">Enterprise SaaS</span>
            </div>
          )}
        </div>

        {/* Mobile close button */}
        {mobileOpen && (
          <button 
            onClick={() => setMobileOpen(false)}
            className="md:hidden p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Desktop Collapse Toggle Button */}
      <div className="hidden md:flex justify-end px-3 py-2 border-b border-slate-800/40">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors w-full flex items-center justify-center gap-2 text-xs"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <div className="flex items-center justify-between w-full px-1"><span className="text-[11px] font-semibold text-slate-400">Collapse</span><ChevronLeft className="w-4 h-4" /></div>}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {!collapsed && (
          <div className="px-3 pb-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Main Menu
          </div>
        )}
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (mobileOpen) setMobileOpen(false);
              }}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center ${collapsed ? 'justify-center py-3' : 'justify-between px-3.5 py-2.5'} rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'text-white scale-110' : 'text-slate-400 group-hover:text-slate-200'}`} />
                {!collapsed && <span>{item.label}</span>}
              </div>
              {!collapsed && item.badge && (
                <span className={`px-2 py-0.5 text-[11px] font-semibold rounded-full ${
                  isActive 
                    ? 'bg-white/20 text-white' 
                    : item.badge === 'Live' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* User Profile Footer */}
      <div className={`p-3 m-3 rounded-2xl bg-slate-800/50 border border-slate-700/50 ${collapsed ? 'flex justify-center' : ''}`}>
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs ring-2 ring-blue-500/30 shrink-0">
              RS
            </div>
            {!collapsed && (
              <div className="truncate">
                <p className="text-xs font-semibold text-white truncate">Ramadhir Singh</p>
                <p className="text-[11px] text-slate-400 truncate">Super Admin</p>
              </div>
            )}
          </div>
          {!collapsed && (
            <button 
              onClick={() => setActiveTab('login')}
              title="Logout"
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700/60 rounded-xl transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden md:block sticky top-0 h-screen shrink-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 animate-fade-in">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
