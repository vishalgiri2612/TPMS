"use client";
import React, { useState } from 'react';
import { Globe, ChevronDown, Menu, Check } from 'lucide-react';
import { Breadcrumb } from '../ui/Breadcrumb';
import { SearchBar } from '../ui/SearchBar';
import { NotificationDropdown } from '../ui/NotificationDropdown';
import { ProfileDropdown } from '../ui/ProfileDropdown';
import { ThemeToggle } from '../ui/ThemeToggle';

export default function Header({ activeTab, setActiveTab, setMobileOpen }) {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');
  const [currentDate, setCurrentDate] = useState('Sat, Jun 27, 2026');

  const languages = [
    { code: 'EN', name: 'English (US)' },
    { code: 'ES', name: 'Español' },
    { code: 'FR', name: 'Français' },
    { code: 'DE', name: 'Deutsch' },
  ];

  const getBreadcrumbItems = () => {
    const capitalized = activeTab.charAt(0).toUpperCase() + activeTab.slice(1);
    const pageName = capitalized === 'Ui' ? 'UI Gallery' : capitalized;
    return ['Enterprise', pageName];
  };

  React.useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }));
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 md:px-8 py-3.5 flex items-center justify-between transition-all">
      {/* Left Section: Mobile Toggle & Modular Breadcrumb */}
      <div className="flex items-center gap-3 md:gap-6">
        <button 
          onClick={() => setMobileOpen(true)}
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <Breadcrumb items={getBreadcrumbItems()} />
          <h2 className="text-lg font-bold text-slate-900 tracking-tight capitalize leading-none mt-1">
            {activeTab === 'components' ? 'UI Component Showcase' : activeTab}
          </h2>
        </div>
      </div>

      {/* Center Search Bar Component */}
      <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
        <SearchBar onSearch={(query) => console.log(query)} />
      </div>

      {/* Right Action Icons & User Dropdown Components */}
      <div className="flex items-center gap-2 md:gap-3">
        <span className="hidden xl:inline-block text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/60">
          {currentDate}
        </span>

        <ThemeToggle />

        {/* Language Selector */}
        <div className="relative">
          <button 
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-1.5 p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors text-xs font-semibold"
          >
            <Globe className="w-4 h-4 text-slate-500" />
            <span>{currentLang}</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 animate-fade-in">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setCurrentLang(lang.code);
                    setShowLangMenu(false);
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 text-left"
                >
                  <span>{lang.name}</span>
                  {currentLang === lang.code && <Check className="w-3.5 h-3.5 text-blue-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <NotificationDropdown onNavigate={(tab) => setActiveTab(tab)} />

        <ProfileDropdown onNavigate={(tab) => setActiveTab(tab)} />
      </div>
    </header>
  );
}
