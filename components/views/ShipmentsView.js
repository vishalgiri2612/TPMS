"use client";
import React, { useState } from 'react';
import { 
  Truck, 
  Package, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Upload, 
  Eye, 
  Edit, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  AlertTriangle, 
  Check, 
  Navigation, 
  Calendar, 
  Anchor, 
  ShieldCheck, 
  Activity, 
  Box, 
  X,
  FileText
} from 'lucide-react';
import { mockShipments } from '../../lib/mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { Modal } from '../ui/Modal';
import { EmptyState } from '../ui/EmptyState';
import { Skeleton } from '../ui/Skeleton';

export default function ShipmentsView() {
  const [shipmentsList, setShipmentsList] = useState(mockShipments);
  const [activeShipment, setActiveShipment] = useState(mockShipments[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('asc');

  // Modals & Drawers
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingShipment, setEditingShipment] = useState(null);
  const [inspectingShipment, setInspectingShipment] = useState(null);
  const [deletingShipment, setDeletingShipment] = useState(null);

  // Toast
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    supplier: 'AeroTech Components',
    dealer: 'Apex Distribution Network',
    courier: 'Oceanic Express',
    trackingNumber: '',
    dispatchDate: new Date().toISOString().split('T')[0],
    expectedDelivery: '2026-07-05',
    status: 'Processing',
    items: '800 Units Electronic Goods',
    origin: 'Shanghai Port, CN',
    destination: 'Long Beach, CA, US'
  });

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  // Status Counts for Dashboard Status Cards
  const countPending = shipmentsList.filter(s => s.status === 'Pending').length;
  const countProcessing = shipmentsList.filter(s => s.status === 'Processing').length;
  const countDispatched = shipmentsList.filter(s => s.status === 'Dispatched').length;
  const countInTransit = shipmentsList.filter(s => s.status === 'In Transit').length;
  const countDelivered = shipmentsList.filter(s => s.status === 'Delivered').length;
  const countCancelled = shipmentsList.filter(s => s.status === 'Cancelled').length;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredShipments = shipmentsList
    .filter(s => {
      const matchesSearch = s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            s.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            s.dealer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            s.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            s.courier.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let aVal = a[sortField] || '';
      let bVal = b[sortField] || '';
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });

  const handleOpenAddModal = () => {
    setFormData({
      supplier: 'AeroTech Components',
      dealer: 'Apex Distribution Network',
      courier: 'DHL Global Air',
      trackingNumber: `TRK-${Math.floor(1000 + Math.random() * 9000)}-EX`,
      dispatchDate: new Date().toISOString().split('T')[0],
      expectedDelivery: '2026-07-08',
      status: 'Processing',
      items: '500 Units Spare Parts',
      origin: 'Hamburg Depot, DE',
      destination: 'London Hub, UK'
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (shp) => {
    setEditingShipment(shp);
    setFormData({
      supplier: shp.supplier,
      dealer: shp.dealer,
      courier: shp.courier,
      trackingNumber: shp.trackingNumber,
      dispatchDate: shp.dispatchDate,
      expectedDelivery: shp.expectedDelivery,
      status: shp.status,
      items: shp.items,
      origin: shp.origin,
      destination: shp.destination
    });
  };

  const handleSaveShipment = (e) => {
    e.preventDefault();
    if (editingShipment) {
      setShipmentsList(shipmentsList.map(s => s.id === editingShipment.id ? { ...s, ...formData } : s));
      setEditingShipment(null);
      triggerToast(`Shipment "${editingShipment.id}" updated successfully.`);
    } else {
      const newId = `SHP-${Math.floor(9900 + Math.random() * 90)}`;
      const newShipment = {
        id: newId,
        progress: formData.status === 'Delivered' ? 100 : formData.status === 'In Transit' ? 70 : 25,
        timeline: [
          { title: "Order Processed", date: new Date().toLocaleDateString(), completed: true },
          { title: "In Dispatch Pipeline", date: "Scheduled", completed: false }
        ],
        history: [{ event: "Shipment manifest registered by Admin", time: "Just now" }],
        ...formData
      };
      setShipmentsList([newShipment, ...shipmentsList]);
      setActiveShipment(newShipment);
      setShowAddModal(false);
      triggerToast(`New Shipment Dispatch "${newId}" created.`);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingShipment) {
      setShipmentsList(shipmentsList.filter(s => s.id !== deletingShipment.id));
      triggerToast(`Shipment "${deletingShipment.id}" archived.`);
      setDeletingShipment(null);
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Delivered': return 'success';
      case 'In Transit': return 'default';
      case 'Dispatched': return 'purple';
      case 'Processing': return 'warning';
      case 'Pending': return 'secondary';
      case 'Cancelled': return 'danger';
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
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Shipment & Logistics Dispatch</h1>
          <p className="text-xs text-slate-500 mt-1">Real-time GPS cargo tracking, courier telemetry, and customs clearance audit.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button onClick={() => triggerToast('Importing freight manifests...')} variant="outline" size="sm" className="gap-1.5">
            <Upload className="w-3.5 h-3.5 text-slate-500" /> Import Manifest
          </Button>
          <Button onClick={() => triggerToast('Exporting shipment logs CSV...')} variant="outline" size="sm" className="gap-1.5">
            <Download className="w-3.5 h-3.5 text-slate-500" /> Export CSV
          </Button>
          <Button onClick={handleOpenAddModal} size="sm" className="gap-1.5 shadow-lg shadow-blue-600/30">
            <Plus className="w-4 h-4" /> Create Shipment Dispatch
          </Button>
        </div>
      </div>

      {/* 2. Shipment Dashboard Status Cards (6 KPI Status Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
        {[
          { label: 'Pending', count: countPending, color: 'bg-slate-100 text-slate-700 border-slate-200' },
          { label: 'Processing', count: countProcessing, color: 'bg-amber-50 text-amber-700 border-amber-200' },
          { label: 'Dispatched', count: countDispatched, color: 'bg-purple-50 text-purple-700 border-purple-200' },
          { label: 'In Transit', count: countInTransit, color: 'bg-blue-50 text-blue-700 border-blue-200' },
          { label: 'Delivered', count: countDelivered, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
          { label: 'Cancelled', count: countCancelled, color: 'bg-red-50 text-red-700 border-red-200' },
        ].map((st, idx) => (
          <Card key={idx} onClick={() => setStatusFilter(st.label)} className="p-4 card-hover cursor-pointer text-center flex flex-col justify-between">
            <span className="text-[11px] font-semibold text-slate-500 block">{st.label}</span>
            <span className="text-2xl font-extrabold text-slate-900 my-1 block">{st.count}</span>
            <Badge variant={getStatusBadgeVariant(st.label)} className="justify-center text-[10px]">{st.label}</Badge>
          </Card>
        ))}
      </div>

      {/* 3. Featured Shipment Tracking Card & Visual Timeline */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 md:p-8 text-white shadow-2xl border-slate-800 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-blue-500/20 text-blue-400 font-mono text-xs font-bold rounded-full border border-blue-500/30">
                {activeShipment.id}
              </span>
              <Badge variant={getStatusBadgeVariant(activeShipment.status)} className="px-3 py-1">
                {activeShipment.status}
              </Badge>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight mt-3">{activeShipment.items}</h2>
            <p className="text-xs text-slate-400 mt-1">
              Supplier: <span className="text-slate-200 font-semibold">{activeShipment.supplier}</span> → Dealer: <span className="text-blue-400 font-semibold">{activeShipment.dealer}</span>
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Courier: <span className="text-slate-200 font-semibold">{activeShipment.courier}</span> • Tracking #: <span className="text-slate-300 font-mono">{activeShipment.trackingNumber}</span></p>
          </div>

          {/* Progress Indicator Component */}
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 min-w-64">
            <div className="flex justify-between items-center text-xs mb-2">
              <span className="text-slate-400 font-semibold">Fulfillment Completion</span>
              <span className="font-bold text-blue-400">{activeShipment.progress}%</span>
            </div>
            <div className="w-full bg-slate-700 h-2.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-full rounded-full transition-all duration-500" style={{ width: `${activeShipment.progress}%` }} />
            </div>
          </div>
        </div>

        {/* Visual Step-by-Step Tracking Timeline */}
        <div className="pt-8">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">Live Tracking Timeline</h4>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {(activeShipment.timeline || []).map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-start">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                    step.completed 
                      ? 'bg-blue-600 text-white ring-4 ring-blue-600/20' 
                      : 'bg-slate-800 text-slate-500 border border-slate-700'
                  }`}>
                    {step.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                  </div>
                </div>
                <p className={`text-xs font-bold ${step.completed ? 'text-white' : 'text-slate-500'}`}>{step.title}</p>
                <span className="text-[10px] text-slate-400 mt-0.5">{step.date}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* 4. Shipment Statistics & Modern Analytics Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Modern Vector SVG Dispatch Performance Chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Dispatch Analytics & On-Time Performance</h3>
              <p className="text-xs text-slate-500">Weekly freight volume vs courier fulfillment targets</p>
            </div>
            <Badge variant="success">98.4% On-Time</Badge>
          </div>

          <div className="relative w-full h-56">
            <svg className="w-full h-full" viewBox="0 0 500 180">
              <line x1="30" y1="30" x2="480" y2="30" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="30" y1="80" x2="480" y2="80" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="30" y1="130" x2="480" y2="130" stroke="#E2E8F0" strokeWidth="1" />

              <path d="M 40 120 L 120 70 L 200 90 L 280 40 L 360 60 L 440 20" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
              
              {[
                { x: 40, day: 'Mon', y: 120 }, { x: 120, day: 'Tue', y: 70 }, { x: 200, day: 'Wed', y: 90 },
                { x: 280, day: 'Thu', y: 40 }, { x: 360, day: 'Fri', y: 60 }, { x: 440, day: 'Sat', y: 20 }
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
                  <text x={pt.x} y="152" fill="#64748B" fontSize="10" fontWeight="600" textAnchor="middle">{pt.day}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* Recent Shipments Widget */}
        <Card className="p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base mb-4">Recent Cargo Widget</h3>
            <div className="space-y-3">
              {shipmentsList.slice(0, 3).map((shp) => (
                <div 
                  key={shp.id} 
                  onClick={() => setActiveShipment(shp)}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all ${activeShipment.id === shp.id ? 'bg-blue-50/80 border-blue-200' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-blue-600 text-xs">{shp.id}</span>
                    <Badge variant={getStatusBadgeVariant(shp.status)} className="text-[10px]">{shp.status}</Badge>
                  </div>
                  <p className="text-xs font-bold text-slate-800 mt-1 truncate">{shp.items}</p>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{shp.courier} • ETA: {shp.expectedDelivery}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

      </div>

      {/* 5. Search, Filters, & Controls Bar */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tracking #, supplier, dealer, courier..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <Filter className="w-4 h-4 text-slate-400 mr-1 shrink-0" />
          {['All', 'Pending', 'Processing', 'Dispatched', 'In Transit', 'Delivered', 'Cancelled'].map((status) => (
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

      {/* 6. Shipment Table Component */}
      {filteredShipments.length === 0 ? (
        <EmptyState 
          icon={Truck}
          title="No Shipments Found"
          description="There are no dispatch records matching your current filter criteria."
          actionLabel="Reset Filters"
          onAction={() => { setSearchTerm(''); setStatusFilter('All'); }}
        />
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead onClick={() => handleSort('id')} className="cursor-pointer hover:text-slate-900 px-5">
                  <div className="flex items-center gap-1">Shipment ID <ArrowUpDown className="w-3 h-3" /></div>
                </TableHead>
                <TableHead onClick={() => handleSort('supplier')} className="cursor-pointer hover:text-slate-900">Supplier</TableHead>
                <TableHead onClick={() => handleSort('dealer')} className="cursor-pointer hover:text-slate-900">Dealer</TableHead>
                <TableHead>Courier</TableHead>
                <TableHead>Tracking Number</TableHead>
                <TableHead>Dispatch Date</TableHead>
                <TableHead>Expected Delivery</TableHead>
                <TableHead onClick={() => handleSort('status')} className="cursor-pointer hover:text-slate-900">Current Status</TableHead>
                <TableHead className="text-right px-5">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredShipments.map((shp) => (
                <TableRow key={shp.id} className={activeShipment.id === shp.id ? 'bg-blue-50/40' : undefined}>
                  <TableCell className="font-mono font-bold text-blue-600 px-5 text-[11px]">{shp.id}</TableCell>
                  <TableCell className="font-bold text-slate-900">{shp.supplier}</TableCell>
                  <TableCell className="text-slate-800 font-semibold">{shp.dealer}</TableCell>
                  <TableCell className="text-slate-700">{shp.courier}</TableCell>
                  <TableCell className="font-mono text-slate-500 text-[11px]">{shp.trackingNumber}</TableCell>
                  <TableCell className="text-slate-600 text-[11px]">{shp.dispatchDate}</TableCell>
                  <TableCell className="text-slate-600 font-semibold text-[11px]">{shp.expectedDelivery}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(shp.status)}>{shp.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right px-5">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => { setActiveShipment(shp); setInspectingShipment(shp); }}
                        title="View Shipment Details Drawer" 
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleOpenEditModal(shp)}
                        title="Edit Shipment" 
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setDeletingShipment(shp)}
                        title="Delete Shipment" 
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
            <span>Showing 1 to {filteredShipments.length} of {shipmentsList.length} shipment dispatches</span>
            <div className="flex items-center gap-2">
              <button disabled className="p-1.5 rounded-lg border border-slate-200 text-slate-300 cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
              <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold">1</span>
              <button className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </Card>
      )}

      {/* 7. Create & Edit Shipment Modal Form */}
      <Modal 
        isOpen={showAddModal || !!editingShipment} 
        onClose={() => { setShowAddModal(false); setEditingShipment(null); }} 
        title={editingShipment ? `Edit Dispatch manifest: ${editingShipment.id}` : "Create New Shipment Dispatch"}
      >
        <form onSubmit={handleSaveShipment} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Supplier Vendor</label>
              <input 
                type="text" 
                required
                value={formData.supplier} 
                onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Destination Dealer</label>
              <input 
                type="text" 
                required
                value={formData.dealer} 
                onChange={(e) => setFormData({ ...formData, dealer: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Courier Partner</label>
              <select 
                value={formData.courier} 
                onChange={(e) => setFormData({ ...formData, courier: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
              >
                <option value="Oceanic Express">Oceanic Express</option>
                <option value="DHL Global Air">DHL Global Air</option>
                <option value="FedEx Freight">FedEx Freight</option>
                <option value="UPS Worldwide">UPS Worldwide</option>
                <option value="Maersk Line">Maersk Line</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tracking Number</label>
              <input 
                type="text" 
                required
                value={formData.trackingNumber} 
                onChange={(e) => setFormData({ ...formData, trackingNumber: e.target.value })}
                placeholder="TRK-9901-OCEAN" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Dispatch Date</label>
              <input 
                type="text" 
                value={formData.dispatchDate} 
                onChange={(e) => setFormData({ ...formData, dispatchDate: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Expected Delivery</label>
              <input 
                type="text" 
                value={formData.expectedDelivery} 
                onChange={(e) => setFormData({ ...formData, expectedDelivery: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Current Status Scope</label>
            <select 
              value={formData.status} 
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
            >
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Dispatched">Dispatched</option>
              <option value="In Transit">In Transit</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <Button type="button" onClick={() => { setShowAddModal(false); setEditingShipment(null); }} variant="outline" size="sm">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingShipment ? "Save Manifest" : "Dispatch Cargo"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* 8. Shipment Details Page Drawer (Tracking Timeline, Progress Indicator, History & Activity Log) */}
      {inspectingShipment && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-lg h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto border-l border-slate-200">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-600/30">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-none">Shipment {inspectingShipment.id}</h3>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">Tracking: {inspectingShipment.trackingNumber}</span>
                  </div>
                </div>
                <button onClick={() => setInspectingShipment(null)} className="p-1 text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
              </div>

              {/* Progress Indicator Component in Drawer */}
              <div className="mt-6 p-5 bg-slate-900 text-white rounded-3xl space-y-3 shadow-lg">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Courier: <strong>{inspectingShipment.courier}</strong></span>
                  <Badge variant={getStatusBadgeVariant(inspectingShipment.status)}>{inspectingShipment.status}</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-blue-400">
                    <span>Transit Progress</span>
                    <span>{inspectingShipment.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: `${inspectingShipment.progress}%` }} />
                  </div>
                </div>
              </div>

              {/* Tracking Timeline */}
              <div className="mt-6 space-y-3">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400">Tracking Timeline Stages</h4>
                <div className="space-y-3 pl-2 border-l-2 border-slate-100 text-xs">
                  {(inspectingShipment.timeline || []).map((step, idx) => (
                    <div key={idx} className="relative pl-4">
                      <div className={`absolute -left-[13px] top-1 w-2.5 h-2.5 rounded-full ${step.completed ? 'bg-blue-600 ring-4 ring-white' : 'bg-slate-300'}`} />
                      <p className={`font-bold ${step.completed ? 'text-slate-900' : 'text-slate-400'}`}>{step.title}</p>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{step.date}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipment History & Activity Log */}
              <div className="mt-6 space-y-3">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400">Shipment History & Audit Log</h4>
                <div className="space-y-2 text-xs">
                  {(inspectingShipment.history || []).map((h, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
                      <Activity className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-slate-800">{h.event}</p>
                        <span className="text-[10px] text-slate-400 block mt-0.5">{h.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-2">
              <Button onClick={() => setInspectingShipment(null)} variant="outline" className="w-full">Close Drawer</Button>
              <Button onClick={() => { const s = inspectingShipment; setInspectingShipment(null); handleOpenEditModal(s); }} className="w-full">Edit Manifest</Button>
            </div>
          </div>
        </div>
      )}

      {/* 9. Delete Confirmation Modal */}
      <Modal 
        isOpen={!!deletingShipment} 
        onClose={() => setDeletingShipment(null)} 
        title="Delete Shipment Dispatch"
      >
        <div className="space-y-4 text-xs">
          <div className="flex items-center gap-3 p-3 bg-red-50 text-red-900 border border-red-200 rounded-2xl">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <p>Are you sure you want to archive shipment manifest <strong>{deletingShipment?.id}</strong>?</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => setDeletingShipment(null)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleDeleteConfirm} variant="destructive" size="sm">Confirm Archive</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
