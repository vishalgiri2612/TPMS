"use client";
import React, { useState } from 'react';
import { 
  Store, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Upload, 
  Mail, 
  Phone, 
  Check, 
  X, 
  Eye, 
  Edit, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  CheckSquare, 
  Square, 
  UserCheck, 
  Clock, 
  AlertTriangle, 
  Star, 
  TrendingUp, 
  Calendar, 
  Activity, 
  Shield,
  Loader2
} from 'lucide-react';
import { mockDealers } from '../../lib/mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { Modal } from '../ui/Modal';
import { EmptyState } from '../ui/EmptyState';
import { Skeleton } from '../ui/Skeleton';

export default function DealersView() {
  const [dealersList, setDealersList] = useState(mockDealers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('dealerName');
  const [sortDirection, setSortDirection] = useState('asc');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Modals & Drawers
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDealer, setEditingDealer] = useState(null);
  const [inspectingDealer, setInspectingDealer] = useState(null);
  const [deletingDealer, setDeletingDealer] = useState(null);
  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false);

  // Toast
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    dealerName: '',
    company: '',
    contact: '',
    email: '',
    phone: '',
    assignedExecutive: 'Sophia Martinez',
    status: 'Active',
    tier: 'Gold Tier',
    location: 'Chicago, IL'
  });

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  // KPI Calculations
  const totalDealersCount = dealersList.length;
  const activeDealersCount = dealersList.filter(d => d.status === 'Active').length;
  const inactiveDealersCount = dealersList.filter(d => d.status === 'Inactive').length;
  const pendingApprovalsCount = dealersList.filter(d => d.status === 'Pending Approval').length;

  // Sorting & Filtering
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredDealers = dealersList
    .filter(d => {
      const matchesSearch = d.dealerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            d.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            d.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            d.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let aVal = a[sortField] || '';
      let bVal = b[sortField] || '';
      if (sortDirection === 'asc') {
        return aVal.localeCompare(bVal);
      } else {
        return bVal.localeCompare(aVal);
      }
    });

  // Bulk Selection
  const toggleSelectAll = () => {
    if (selectedIds.length === filteredDealers.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredDealers.map(d => d.id));
    }
  };

  const toggleSelectOne = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBulkDeleteConfirm = () => {
    setDealersList(dealersList.filter(d => !selectedIds.includes(d.id)));
    triggerToast(`Bulk deleted ${selectedIds.length} dealer accounts.`);
    setSelectedIds([]);
    setShowBulkDeleteModal(false);
  };

  // Handlers
  const handleOpenAddModal = () => {
    setFormData({
      dealerName: '', company: '', contact: '', email: '', phone: '',
      assignedExecutive: 'Sophia Martinez', status: 'Active', tier: 'Gold Tier', location: 'Chicago, IL'
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (dealer) => {
    setEditingDealer(dealer);
    setFormData({
      dealerName: dealer.dealerName,
      company: dealer.company,
      contact: dealer.contact,
      email: dealer.email,
      phone: dealer.phone,
      assignedExecutive: dealer.assignedExecutive,
      status: dealer.status,
      tier: dealer.tier || 'Gold Tier',
      location: dealer.location || 'Chicago, IL'
    });
  };

  const handleSaveDealer = (e) => {
    e.preventDefault();
    if (editingDealer) {
      setDealersList(dealersList.map(d => d.id === editingDealer.id ? { ...d, ...formData } : d));
      setEditingDealer(null);
      triggerToast(`Dealer partner "${formData.dealerName}" updated.`);
    } else {
      const newId = `DLR-${Math.floor(800 + Math.random() * 100)}`;
      const newDealer = { 
        id: newId, 
        createdDate: new Date().toISOString().split('T')[0], 
        activeOrders: 0,
        revenueGenerated: "$0",
        fulfillmentRate: "100%",
        timeline: [{ action: "Account Registered & Assigned", date: new Date().toISOString().split('T')[0], by: "System Admin" }],
        ...formData 
      };
      setDealersList([newDealer, ...dealersList]);
      setShowAddModal(false);
      triggerToast(`New Dealer "${formData.dealerName}" onboarded.`);
    }
  };

  const handleDeleteSingleConfirm = () => {
    if (deletingDealer) {
      setDealersList(dealersList.filter(d => d.id !== deletingDealer.id));
      triggerToast(`Dealer "${deletingDealer.dealerName}" removed.`);
      setDeletingDealer(null);
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Pending Approval': return 'warning';
      case 'Inactive': return 'secondary';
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

      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dealer Partner Governance</h1>
          <p className="text-xs text-slate-500 mt-1">Manage partner distribution nodes, executive assignments, and growth metrics.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button onClick={() => { setIsLoading(true); setTimeout(() => setIsLoading(false), 1200); }} variant="outline" size="sm" className="gap-1.5">
            {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Activity className="w-3.5 h-3.5 text-slate-500" />} 
            Simulate Refresh
          </Button>
          <Button onClick={() => triggerToast('Importing dealer data CSV...')} variant="outline" size="sm" className="gap-1.5">
            <Upload className="w-3.5 h-3.5 text-slate-500" /> Import
          </Button>
          <Button onClick={() => triggerToast('Exporting dealer matrix CSV...')} variant="outline" size="sm" className="gap-1.5">
            <Download className="w-3.5 h-3.5 text-slate-500" /> Export
          </Button>
          <Button onClick={handleOpenAddModal} size="sm" className="gap-1.5 shadow-lg shadow-blue-600/30">
            <Plus className="w-4 h-4" /> Add Dealer
          </Button>
        </div>
      </div>

      {/* 2. Dealer Dashboard Summary KPI Cards (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <Card className="p-5 flex items-center justify-between card-hover">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Total Dealers</span>
            <span className="text-2xl font-bold text-slate-900 tracking-tight mt-1 block">{totalDealersCount}</span>
            <span className="text-[11px] text-slate-400 font-medium">Verified partners</span>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
            <Store className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-5 flex items-center justify-between card-hover">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Active Dealers</span>
            <span className="text-2xl font-bold text-emerald-600 tracking-tight mt-1 block">{activeDealersCount}</span>
            <span className="text-[11px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">Full Fulfillment</span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
            <UserCheck className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-5 flex items-center justify-between card-hover">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Inactive Dealers</span>
            <span className="text-2xl font-bold text-slate-600 tracking-tight mt-1 block">{inactiveDealersCount}</span>
            <span className="text-[11px] text-slate-400 font-medium">Dormant accounts</span>
          </div>
          <div className="p-3 bg-slate-100 text-slate-600 rounded-2xl">
            <Store className="w-5 h-5 opacity-50" />
          </div>
        </Card>

        <Card className="p-5 flex items-center justify-between card-hover">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Pending Approvals</span>
            <span className="text-2xl font-bold text-amber-600 tracking-tight mt-1 block">{pendingApprovalsCount}</span>
            <span className="text-[11px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-bold">Action Required</span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
            <Clock className="w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* 3. Search, Filter, & Bulk Actions Bar */}
      <Card className="p-4 space-y-3 md:space-y-0 md:flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search dealer name, company, or ID..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedIds.length > 0 && (
            <Button 
              onClick={() => setShowBulkDeleteModal(true)} 
              variant="destructive" 
              size="sm"
              className="gap-1.5 animate-fade-in"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete Selected ({selectedIds.length})
            </Button>
          )}

          <div className="flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-slate-400 mr-1 shrink-0" />
            {['All', 'Active', 'Pending Approval', 'Inactive'].map((status) => (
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
        </div>
      </Card>

      {/* 4. Dealer List Data Table (Responsive Data Table) */}
      {isLoading ? (
        <Card className="p-6 space-y-4">
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </Card>
      ) : filteredDealers.length === 0 ? (
        <EmptyState 
          icon={Store}
          title="No Dealer Accounts Found"
          description="There are no partner dealers matching your search terms or filter criteria."
          actionLabel="Clear Filters"
          onAction={() => { setSearchTerm(''); setStatusFilter('All'); }}
        />
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10 px-4">
                  <button onClick={toggleSelectAll} className="text-slate-400 hover:text-slate-600">
                    {selectedIds.length === filteredDealers.length ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4" />}
                  </button>
                </TableHead>
                <TableHead onClick={() => handleSort('id')} className="cursor-pointer hover:text-slate-900">
                  <div className="flex items-center gap-1">Dealer ID <ArrowUpDown className="w-3 h-3" /></div>
                </TableHead>
                <TableHead onClick={() => handleSort('dealerName')} className="cursor-pointer hover:text-slate-900">
                  <div className="flex items-center gap-1">Dealer Name <ArrowUpDown className="w-3 h-3" /></div>
                </TableHead>
                <TableHead onClick={() => handleSort('company')} className="cursor-pointer hover:text-slate-900">
                  <div className="flex items-center gap-1">Company <ArrowUpDown className="w-3 h-3" /></div>
                </TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Email & Phone</TableHead>
                <TableHead>Assigned Exec</TableHead>
                <TableHead onClick={() => handleSort('status')} className="cursor-pointer hover:text-slate-900">
                  <div className="flex items-center gap-1">Status <ArrowUpDown className="w-3 h-3" /></div>
                </TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead className="text-right px-5">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDealers.map((d) => {
                const isSelected = selectedIds.includes(d.id);
                return (
                  <TableRow key={d.id} className={isSelected ? 'bg-blue-50/40' : undefined}>
                    <TableCell className="px-4">
                      <button onClick={() => toggleSelectOne(d.id)} className="text-slate-400 hover:text-slate-600">
                        {isSelected ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4" />}
                      </button>
                    </TableCell>
                    <TableCell className="font-mono font-bold text-blue-600 text-[11px]">{d.id}</TableCell>
                    <TableCell className="font-bold text-slate-900">{d.dealerName}</TableCell>
                    <TableCell className="text-slate-700 font-semibold">{d.company}</TableCell>
                    <TableCell className="text-slate-800">{d.contact}</TableCell>
                    <TableCell className="text-slate-600">
                      <div>{d.email}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{d.phone}</div>
                    </TableCell>
                    <TableCell className="text-slate-700 font-medium">
                      <span className="inline-flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md text-[11px]">
                        {d.assignedExecutive}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(d.status)}>{d.status}</Badge>
                    </TableCell>
                    <TableCell className="text-slate-500 text-[11px]">{d.createdDate}</TableCell>
                    <TableCell className="text-right px-5">
                      <div className="flex items-center justify-end gap-1">
                        <button 
                          onClick={() => setInspectingDealer(d)}
                          title="View Dealer Details Page Drawer" 
                          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleOpenEditModal(d)}
                          title="Edit Dealer" 
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeletingDealer(d)}
                          title="Delete Dealer" 
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/50">
            <span>Showing 1 to {filteredDealers.length} of {dealersList.length} dealer accounts</span>
            <div className="flex items-center gap-2">
              <button disabled className="p-1.5 rounded-lg border border-slate-200 text-slate-300 cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
              <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold">1</span>
              <button className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </Card>
      )}

      {/* 5. Create / Edit Dealer Form Modal */}
      <Modal 
        isOpen={showAddModal || !!editingDealer} 
        onClose={() => { setShowAddModal(false); setEditingDealer(null); }} 
        title={editingDealer ? `Edit Dealer Profile: ${editingDealer.dealerName}` : "Onboard New Partner Dealer"}
      >
        <form onSubmit={handleSaveDealer} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Dealer Name</label>
              <input 
                type="text" 
                required
                value={formData.dealerName} 
                onChange={(e) => setFormData({ ...formData, dealerName: e.target.value })}
                placeholder="e.g. Apex Distribution Network" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company Name</label>
              <input 
                type="text" 
                required
                value={formData.company} 
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Apex Global Corp" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Contact Lead Person</label>
              <input 
                type="text" 
                required
                value={formData.contact} 
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                placeholder="James Wilson" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Assigned Executive</label>
              <select 
                value={formData.assignedExecutive} 
                onChange={(e) => setFormData({ ...formData, assignedExecutive: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
              >
                <option value="Sophia Martinez">Sophia Martinez</option>
                <option value="Jonathan Vance">Jonathan Vance</option>
                <option value="Emily Watson">Emily Watson</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <input 
                type="email" 
                required
                value={formData.email} 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="j.wilson@apexdist.com" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
              <input 
                type="text" 
                required
                value={formData.phone} 
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Status Scope</label>
              <select 
                value={formData.status} 
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
              >
                <option value="Active">Active</option>
                <option value="Pending Approval">Pending Approval</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Partner Tier</label>
              <select 
                value={formData.tier} 
                onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
              >
                <option value="Platinum Tier">Platinum Tier</option>
                <option value="Gold Tier">Gold Tier</option>
                <option value="Silver Tier">Silver Tier</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <Button type="button" onClick={() => { setShowAddModal(false); setEditingDealer(null); }} variant="outline" size="sm">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingDealer ? "Save Partner Profile" : "Onboard Dealer"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* 6. Dealer Details Page Drawer (Dealer Profile Card, Dealer Statistics, Dealer Activity Timeline) */}
      {inspectingDealer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-lg h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto border-l border-slate-200">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold shadow-md">
                    <Store className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-none">{inspectingDealer.dealerName}</h3>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">ID: {inspectingDealer.id} • {inspectingDealer.company}</span>
                  </div>
                </div>
                <button onClick={() => setInspectingDealer(null)} className="p-1 text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
              </div>

              {/* Dealer Profile Card */}
              <div className="mt-6 p-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl space-y-3 shadow-lg">
                <div className="flex justify-between items-start">
                  <Badge variant="purple">{inspectingDealer.tier || 'Gold Tier'}</Badge>
                  <Badge variant={getStatusBadgeVariant(inspectingDealer.status)}>{inspectingDealer.status}</Badge>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400">Assigned Marketing Executive</h4>
                  <p className="text-sm font-bold text-white mt-0.5">{inspectingDealer.assignedExecutive}</p>
                </div>
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                  <span>📍 {inspectingDealer.location}</span>
                  <span>📅 Member since {inspectingDealer.createdDate}</span>
                </div>
              </div>

              {/* Dealer Statistics */}
              <div className="mt-6 space-y-3">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400">Performance Statistics</h4>
                <div className="grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase">Active Orders</span>
                    <span className="font-extrabold text-slate-900 text-base mt-1 block">{inspectingDealer.activeOrders || 0}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase">ARR Revenue</span>
                    <span className="font-extrabold text-blue-600 text-base mt-1 block">{inspectingDealer.revenueGenerated || "$0"}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase">Fulfillment</span>
                    <span className="font-extrabold text-emerald-600 text-base mt-1 block">{inspectingDealer.fulfillmentRate || "100%"}</span>
                  </div>
                </div>
              </div>

              {/* Dealer Activity Timeline */}
              <div className="mt-6 space-y-3">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400">Activity Timeline</h4>
                <div className="space-y-3 pl-2 border-l-2 border-slate-100 text-xs">
                  {(inspectingDealer.timeline || []).map((t, idx) => (
                    <div key={idx} className="relative pl-4">
                      <div className="absolute -left-[13px] top-1 w-2.5 h-2.5 rounded-full bg-blue-600 ring-4 ring-white" />
                      <p className="font-bold text-slate-800">{t.action}</p>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{t.date} • Logged by {t.by}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-2">
              <Button onClick={() => setInspectingDealer(null)} variant="outline" className="w-full">Close Drawer</Button>
              <Button onClick={() => { const d = inspectingDealer; setInspectingDealer(null); handleOpenEditModal(d); }} className="w-full">Edit Partner Profile</Button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Single Delete Confirmation Modal */}
      <Modal 
        isOpen={!!deletingDealer} 
        onClose={() => setDeletingDealer(null)} 
        title="Delete Dealer Account"
      >
        <div className="space-y-4 text-xs">
          <div className="flex items-center gap-3 p-3 bg-red-50 text-red-900 border border-red-200 rounded-2xl">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <p>Are you sure you want to delete <strong>{deletingDealer?.dealerName}</strong> ({deletingDealer?.id})? This will revoke active fulfillment node status.</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => setDeletingDealer(null)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleDeleteSingleConfirm} variant="destructive" size="sm">Confirm Delete</Button>
          </div>
        </div>
      </Modal>

      {/* 8. Bulk Delete Confirmation Modal */}
      <Modal 
        isOpen={showBulkDeleteModal} 
        onClose={() => setShowBulkDeleteModal(false)} 
        title="Confirm Bulk Deletion"
      >
        <div className="space-y-4 text-xs">
          <div className="flex items-center gap-3 p-3 bg-red-50 text-red-900 border border-red-200 rounded-2xl">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <p>Are you sure you want to permanently delete the <strong>{selectedIds.length} selected dealer accounts</strong>?</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => setShowBulkDeleteModal(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleBulkDeleteConfirm} variant="destructive" size="sm">Confirm Bulk Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
