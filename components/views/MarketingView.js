"use client";
import React, { useState } from 'react';
import { 
  Megaphone, 
  TrendingUp, 
  Target, 
  Users, 
  DollarSign, 
  ArrowUpRight, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Eye, 
  Edit, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  Calendar as CalendarIcon, 
  Bell, 
  Check, 
  AlertTriangle, 
  Layers, 
  Award, 
  Activity,
  BarChart2
} from 'lucide-react';
import { mockMarketingCampaigns } from '../../lib/mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { Modal } from '../ui/Modal';
import { EmptyState } from '../ui/EmptyState';

export default function MarketingView() {
  const [campaignsList, setCampaignsList] = useState(mockMarketingCampaigns);
  const [activeCampaign, setActiveCampaign] = useState(mockMarketingCampaigns[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('title');
  const [sortDirection, setSortDirection] = useState('asc');

  // Modals & Drawers
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [inspectingCampaign, setInspectingCampaign] = useState(null);
  const [deletingCampaign, setDeletingCampaign] = useState(null);

  // Toast
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    manager: 'Sophia Martinez',
    platform: 'LinkedIn & Email',
    budget: '$50,000',
    leads: '500',
    conversion: '15.0%',
    roi: '+250%',
    status: 'Active',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '2026-09-30'
  });

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredCampaigns = campaignsList
    .filter(c => {
      const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            c.manager.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            c.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            c.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let aVal = a[sortField] || '';
      let bVal = b[sortField] || '';
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });

  const handleOpenAddModal = () => {
    setFormData({
      title: '',
      manager: 'Sophia Martinez',
      platform: 'LinkedIn & Email',
      budget: '$60,000',
      leads: '800',
      conversion: '16.5%',
      roi: '+280%',
      status: 'Active',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2026-10-15'
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (cmp) => {
    setEditingCampaign(cmp);
    setFormData({
      title: cmp.title,
      manager: cmp.manager,
      platform: cmp.platform,
      budget: cmp.budget,
      leads: cmp.leads,
      conversion: cmp.conversion,
      roi: cmp.roi,
      status: cmp.status,
      startDate: cmp.startDate,
      endDate: cmp.endDate
    });
  };

  const handleSaveCampaign = (e) => {
    e.preventDefault();
    if (editingCampaign) {
      setCampaignsList(campaignsList.map(c => c.id === editingCampaign.id ? { ...c, ...formData } : c));
      setEditingCampaign(null);
      triggerToast(`Campaign "${formData.title}" updated successfully.`);
    } else {
      const newId = `CMP-${Math.floor(400 + Math.random() * 90)}`;
      const newCampaign = {
        id: newId,
        funnel: { impressions: "30,000", clicks: "5,000", leads: formData.leads, onboarded: "120" },
        timeline: [{ action: "Campaign created and submitted for review", date: new Date().toISOString().split('T')[0], by: formData.manager }],
        ...formData
      };
      setCampaignsList([newCampaign, ...campaignsList]);
      setActiveCampaign(newCampaign);
      setShowAddModal(false);
      triggerToast(`New Marketing Campaign "${formData.title}" launched!`);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingCampaign) {
      setCampaignsList(campaignsList.filter(c => c.id !== deletingCampaign.id));
      triggerToast(`Campaign "${deletingCampaign.title}" archived.`);
      setDeletingCampaign(null);
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Scheduled': return 'warning';
      case 'Completed': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 1. Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Marketing & Partner Acquisition Matrix</h1>
          <p className="text-xs text-slate-500 mt-1">Track campaign ROI, lead funnel conversion rates, and dealer target goals.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button onClick={() => triggerToast('Exporting campaign performance CSV...')} variant="outline" size="sm" className="gap-1.5">
            <Download className="w-3.5 h-3.5 text-slate-500" /> Export Analytics
          </Button>
          <Button onClick={handleOpenAddModal} size="sm" className="gap-1.5 shadow-lg shadow-blue-600/30">
            <Plus className="w-4 h-4" /> Launch New Campaign
          </Button>
        </div>
      </div>

      {/* 2. Marketing Dashboard & Beautiful KPI Cards (5 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
        {[
          { title: 'Total Spend', value: '$260,000', change: '+14%', icon: DollarSign, color: 'text-purple-600 bg-purple-50' },
          { title: 'Total Leads', value: '5,030', change: '+28%', icon: Users, color: 'text-blue-600 bg-blue-50' },
          { title: 'Avg Campaign ROI', value: '312%', change: '+45%', icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50' },
          { title: 'Target Achievement', value: '88.4%', change: '+6.2%', icon: Target, color: 'text-amber-600 bg-amber-50' },
          { title: 'Active Campaigns', value: '28', change: '+4 Active', icon: Megaphone, color: 'text-indigo-600 bg-indigo-50' },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <Card key={idx} className="p-5 flex flex-col justify-between card-hover">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500">{kpi.title}</span>
                <div className={`p-2 rounded-xl ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900 tracking-tight">{kpi.value}</div>
              <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold mt-1">
                <ArrowUpRight className="w-3.5 h-3.5" /> {kpi.change}
              </div>
            </Card>
          );
        })}
      </div>

      {/* 3. Performance Charts & Lead Funnel Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Modern Vector SVG Lead Acquisition Trend Chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Monthly Lead Acquisition & Performance</h3>
              <p className="text-xs text-slate-500">Inbound supplier & dealer leads generated per quarter</p>
            </div>
            <Badge variant="success">High Intent Funnel</Badge>
          </div>

          <div className="relative w-full h-64">
            <svg className="w-full h-full" viewBox="0 0 500 180">
              <line x1="30" y1="30" x2="480" y2="30" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="30" y1="80" x2="480" y2="80" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="30" y1="130" x2="480" y2="130" stroke="#E2E8F0" strokeWidth="1" />

              <path d="M 40 130 Q 120 100, 200 80 T 360 40 L 440 15" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
              
              {[
                { x: 40, month: 'Jan', y: 130 }, { x: 120, month: 'Feb', y: 100 }, { x: 200, month: 'Mar', y: 80 },
                { x: 280, month: 'Apr', y: 60 }, { x: 360, month: 'May', y: 40 }, { x: 440, month: 'Jun', y: 15 }
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />
                  <text x={pt.x} y="152" fill="#64748B" fontSize="10" fontWeight="600" textAnchor="middle">{pt.month}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* Lead Funnel & Dealer Performance Widget */}
        <Card className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 text-base">Lead Conversion Funnel</h3>
              <span className="text-xs font-bold text-blue-600">{activeCampaign.conversion} Avg</span>
            </div>
            <p className="text-xs text-slate-500 mb-6">Attribution metrics for {activeCampaign.title}.</p>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex justify-between items-center">
                <span className="text-slate-600 font-semibold">1. Ad Impressions</span>
                <span className="font-bold text-slate-900">{activeCampaign.funnel?.impressions || "45,000"}</span>
              </div>
              <div className="bg-blue-50/60 p-3 rounded-2xl border border-blue-100 flex justify-between items-center">
                <span className="text-blue-900 font-semibold">2. Clicks & Engagements</span>
                <span className="font-bold text-blue-600">{activeCampaign.funnel?.clicks || "8,200"}</span>
              </div>
              <div className="bg-indigo-50/60 p-3 rounded-2xl border border-indigo-100 flex justify-between items-center">
                <span className="text-indigo-900 font-semibold">3. Qualified Leads</span>
                <span className="font-bold text-indigo-600">{activeCampaign.funnel?.leads || activeCampaign.leads}</span>
              </div>
              <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 flex justify-between items-center">
                <span className="text-emerald-900 font-semibold">4. Partners Onboarded</span>
                <span className="font-bold text-emerald-600">{activeCampaign.funnel?.onboarded || "210"}</span>
              </div>
            </div>
          </div>

          <Button onClick={() => setInspectingCampaign(activeCampaign)} variant="outline" size="sm" className="w-full mt-6">
            View Campaign Details Drawer &rarr;
          </Button>
        </Card>

      </div>

      {/* 4. Active Campaign Cards Grid */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-900 text-base">Featured Active Campaign Cards</h3>
          <span className="text-xs text-slate-500 font-medium">Click card to inspect funnel metrics</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {campaignsList.map((cmp) => (
            <Card 
              key={cmp.id} 
              onClick={() => setActiveCampaign(cmp)}
              className={`p-6 card-hover cursor-pointer flex flex-col justify-between ${activeCampaign.id === cmp.id ? 'ring-2 ring-blue-600' : ''}`}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md uppercase">
                    {cmp.platform}
                  </span>
                  <Badge variant={getStatusBadgeVariant(cmp.status)}>{cmp.status}</Badge>
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1 line-clamp-1">{cmp.title}</h4>
                <p className="text-[11px] text-slate-400 font-mono">Manager: {cmp.manager}</p>

                <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-100 text-center">
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-medium block">Budget</span>
                    <span className="font-bold text-slate-900 text-xs mt-0.5 block">{cmp.budget}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-medium block">Est. ROI</span>
                    <span className="font-extrabold text-emerald-600 text-xs mt-0.5 block">{cmp.roi}</span>
                  </div>
                </div>
              </div>

              <Button onClick={(e) => { e.stopPropagation(); setInspectingCampaign(cmp); }} variant="secondary" size="sm" className="w-full mt-4 text-[11px]">
                View Details
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* 5. Search, Filter, & Controls Bar */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search campaign, manager, or platform..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <Filter className="w-4 h-4 text-slate-400 mr-1 shrink-0" />
          {['All', 'Active', 'Scheduled', 'Completed'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                statusFilter === status 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </Card>

      {/* 6. Campaign Data Table Component */}
      {filteredCampaigns.length === 0 ? (
        <EmptyState 
          icon={Megaphone}
          title="No Marketing Campaigns Found"
          description="There are no campaign records matching your current filter parameters."
          actionLabel="Reset Filters"
          onAction={() => { setSearchTerm(''); setStatusFilter('All'); }}
        />
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead onClick={() => handleSort('title')} className="cursor-pointer hover:text-slate-900 px-5">
                  <div className="flex items-center gap-1">Campaign <ArrowUpDown className="w-3 h-3" /></div>
                </TableHead>
                <TableHead onClick={() => handleSort('manager')} className="cursor-pointer hover:text-slate-900">Manager</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>Conversion</TableHead>
                <TableHead onClick={() => handleSort('status')} className="cursor-pointer hover:text-slate-900">Status</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead className="text-right px-5">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCampaigns.map((cmp) => (
                <TableRow key={cmp.id} className={activeCampaign.id === cmp.id ? 'bg-blue-50/40' : undefined}>
                  <TableCell className="font-bold text-slate-900 px-5">
                    <div>
                      <p className="font-bold text-slate-900 text-xs">{cmp.title}</p>
                      <span className="text-[10px] text-slate-400 font-mono">{cmp.id} • {cmp.platform}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold text-slate-800">{cmp.manager}</TableCell>
                  <TableCell className="font-bold text-slate-900 text-[11px]">{cmp.budget}</TableCell>
                  <TableCell className="font-bold text-blue-600 text-[11px]">{cmp.leads}</TableCell>
                  <TableCell className="font-bold text-emerald-600 text-[11px]">{cmp.conversion}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(cmp.status)}>{cmp.status}</Badge>
                  </TableCell>
                  <TableCell className="text-slate-500 text-[11px]">{cmp.startDate}</TableCell>
                  <TableCell className="text-slate-500 text-[11px]">{cmp.endDate}</TableCell>
                  <TableCell className="text-right px-5">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => { setActiveCampaign(cmp); setInspectingCampaign(cmp); }}
                        title="View Campaign Details Drawer" 
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleOpenEditModal(cmp)}
                        title="Edit Campaign" 
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setDeletingCampaign(cmp)}
                        title="Delete Campaign" 
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/50">
            <span>Showing 1 to {filteredCampaigns.length} of {campaignsList.length} campaigns</span>
            <div className="flex items-center gap-2">
              <button disabled className="p-1.5 rounded-lg border border-slate-200 text-slate-300 cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
              <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold">1</span>
              <button className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </Card>
      )}

      {/* 7. Marketing Calendar & Goal Notifications Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Marketing Calendar Widget */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-blue-600" /> Upcoming Marketing Events
            </h3>
            <span className="text-xs font-semibold text-blue-600">Q3 Schedule</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800">Q3 Global Supplier Summit Keynote</p>
                <span className="text-[10px] text-slate-400">July 10, 2026 • Live Event</span>
              </div>
              <Badge variant="purple">Summit</Badge>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800">Compliance Automation Webinar</p>
                <span className="text-[10px] text-slate-400">July 15, 2026 • Virtual</span>
              </div>
              <Badge variant="default">Webinar</Badge>
            </div>
          </div>
        </Card>

        {/* Campaign Goal Notification Widget */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-600" /> Milestone Notifications
            </h3>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          </div>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex gap-3">
              <Award className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-emerald-900">Campaign Target Exceeded!</p>
                <p className="text-[11px] text-emerald-700 mt-0.5">Q3 Global Supplier Expansion crossed 1,400 high-intent leads.</p>
              </div>
            </div>
          </div>
        </Card>

      </div>

      {/* 8. Create & Edit Campaign Modal Form */}
      <Modal 
        isOpen={showAddModal || !!editingCampaign} 
        onClose={() => { setShowAddModal(false); setEditingCampaign(null); }} 
        title={editingCampaign ? `Edit Campaign: ${editingCampaign.title}` : "Launch New Marketing Campaign"}
      >
        <form onSubmit={handleSaveCampaign} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Campaign Title</label>
            <input 
              type="text" 
              required
              value={formData.title} 
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Q3 Global Supplier Expansion" 
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Campaign Manager</label>
              <select 
                value={formData.manager} 
                onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
              >
                <option value="Sophia Martinez">Sophia Martinez</option>
                <option value="Jonathan Vance">Jonathan Vance</option>
                <option value="Emily Watson">Emily Watson</option>
                <option value="Ramadhir Singh">Ramadhir Singh</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Platform Channels</label>
              <input 
                type="text" 
                required
                value={formData.platform} 
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                placeholder="e.g. LinkedIn & Email" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500" 
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Budget</label>
              <input 
                type="text" 
                required
                value={formData.budget} 
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="$50,000" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Target Leads</label>
              <input 
                type="text" 
                required
                value={formData.leads} 
                onChange={(e) => setFormData({ ...formData, leads: e.target.value })}
                placeholder="500" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Status</label>
              <select 
                value={formData.status} 
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
              >
                <option value="Active">Active</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Start Date</label>
              <input 
                type="text" 
                value={formData.startDate} 
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">End Date</label>
              <input 
                type="text" 
                value={formData.endDate} 
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <Button type="button" onClick={() => { setShowAddModal(false); setEditingCampaign(null); }} variant="outline" size="sm">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingCampaign ? "Save Campaign" : "Launch Campaign"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* 9. Campaign Details Page Drawer */}
      {inspectingCampaign && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-lg h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto border-l border-slate-200">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-none">{inspectingCampaign.title}</h3>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">ID: {inspectingCampaign.id} • {inspectingCampaign.platform}</span>
                  </div>
                </div>
                <button onClick={() => setInspectingCampaign(null)} className="p-1 text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
              </div>

              <div className="mt-6 p-5 bg-slate-900 text-white rounded-3xl space-y-3 shadow-lg">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Manager: <strong>{inspectingCampaign.manager}</strong></span>
                  <Badge variant={getStatusBadgeVariant(inspectingCampaign.status)}>{inspectingCampaign.status}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-center text-xs">
                  <div><span className="text-[10px] text-slate-400 block">Budget</span><span className="font-bold text-white mt-0.5 block">{inspectingCampaign.budget}</span></div>
                  <div><span className="text-[10px] text-slate-400 block">Leads</span><span className="font-bold text-blue-400 mt-0.5 block">{inspectingCampaign.leads}</span></div>
                  <div><span className="text-[10px] text-slate-400 block">Estimated ROI</span><span className="font-extrabold text-emerald-400 mt-0.5 block">{inspectingCampaign.roi}</span></div>
                </div>
              </div>

              {/* Lead Funnel Breakdown in Drawer */}
              <div className="mt-6 space-y-3 text-xs">
                <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2">Lead Conversion Funnel Breakdown</h4>
                <div className="space-y-2">
                  <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Ad Impressions:</span><strong>{inspectingCampaign.funnel?.impressions || '45,000'}</strong></div>
                  <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Clicks & Engagements:</span><strong>{inspectingCampaign.funnel?.clicks || '8,200'}</strong></div>
                  <div className="p-3 bg-blue-50 rounded-xl flex justify-between text-blue-900"><span>Generated Leads:</span><strong>{inspectingCampaign.leads}</strong></div>
                  <div className="p-3 bg-emerald-50 rounded-xl flex justify-between text-emerald-900"><span>Partners Onboarded:</span><strong>{inspectingCampaign.funnel?.onboarded || '210'}</strong></div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-2">
              <Button onClick={() => setInspectingCampaign(null)} variant="outline" className="w-full">Close Drawer</Button>
              <Button onClick={() => { const c = inspectingCampaign; setInspectingCampaign(null); handleOpenEditModal(c); }} className="w-full">Edit Campaign</Button>
            </div>
          </div>
        </div>
      )}

      {/* 10. Delete Confirmation Modal */}
      <Modal 
        isOpen={!!deletingCampaign} 
        onClose={() => setDeletingCampaign(null)} 
        title="Delete Marketing Campaign"
      >
        <div className="space-y-4 text-xs">
          <div className="flex items-center gap-3 p-3 bg-red-50 text-red-900 border border-red-200 rounded-2xl">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <p>Are you sure you want to archive <strong>{deletingCampaign?.title}</strong> ({deletingCampaign?.id})?</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => setDeletingCampaign(null)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleDeleteConfirm} variant="destructive" size="sm">Confirm Archive</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
