"use client";
import React, { useState } from 'react';
import Shell from '../components/layout/Shell';
import LoginView from '../components/views/LoginView';
import DashboardView from '../components/views/DashboardView';
import SuppliersView from '../components/views/SuppliersView';
import DealersView from '../components/views/DealersView';
import ShipmentsView from '../components/views/ShipmentsView';
import MarketingView from '../components/views/MarketingView';
import ReportsView from '../components/views/ReportsView';
import NotificationsView from '../components/views/NotificationsView';
import SettingsView from '../components/views/SettingsView';
import ProfileView from '../components/views/ProfileView';
import UsersView from '../components/views/UsersView';
import ComponentShowcase from '../components/ui/ComponentShowcase';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'login':
        return <LoginView setActiveTab={setActiveTab} />;
      case 'dashboard':
        return <DashboardView setActiveTab={setActiveTab} />;
      case 'suppliers':
        return <SuppliersView />;
      case 'dealers':
        return <DealersView />;
      case 'shipments':
        return <ShipmentsView />;
      case 'marketing':
        return <MarketingView />;
      case 'reports':
        return <ReportsView />;
      case 'notifications':
        return <NotificationsView />;
      case 'settings':
        return <SettingsView />;
      case 'profile':
        return <ProfileView />;
      case 'users':
        return <UsersView />;
      case 'components':
        return <ComponentShowcase />;
      default:
        return <DashboardView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <Shell activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderActiveView()}
    </Shell>
  );
}