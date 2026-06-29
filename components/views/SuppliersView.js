"use client";
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Upload, 
  Building2, 
  Mail, 
  Phone, 
  Check, 
  X, 
  Eye, 
  Edit, 
  Trash2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Star,
  ShieldCheck,
  FileText,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { mockSuppliers } from '../../lib/mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { Modal } from '../ui/Modal';
import { EmptyState } from '../ui/EmptyState';

export default function SuppliersView() {
  const [suppliersList, setSuppliersList] = useState(mockSuppliers);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Modals & Drawer States
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [inspectingSupplier, setInspectingSupplier] = useState(null);
  const [deletingSupplier, setDeletingSupplier] = useState(null);
  
  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Form State for Create / Edit
  const [formData, setFormData] = useState({
    company: '',
    gst: '',
    contact: '',
    email: '',
    phone: '',
    status: 'Active'
  });

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const filteredSuppliers = suppliersList.filter(s => {
    const matchesSearch = s.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.gst.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.contact.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handlers
  const handleOpenAddModal = () => {
    setFormData({ company: '', gst: '', contact: '', email: '', phone: '', status: 'Active' });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (sup) => {
    setEditingSupplier(sup);
    setFormData({
      company: sup.company,
      gst: sup.gst,
      contact: sup.contact,
      email: sup.email,
      phone: sup.phone,
      status: sup.status
    });
  };

  const handleSaveSupplier = (e) => {
    e.preventDefault();
    if (editingSupplier) {
      setSuppliersList(suppliersList.map(s => s.id === editingSupplier.id ? { ...s, ...formData } : s));
      setEditingSupplier(null);
      triggerToast(`Supplier "${formData.company}" updated successfully!`);
    } else {
      const newId = `SUP-${Math.floor(100 + Math.random() * 900)}`;
      const newSup = { id: newId, rating: 4.8, createdDate: new Date().toISOString().split('T')[0], ...formData };
      setSuppliersList([newSup, ...suppliersList]);
      setShowAddModal(false);
      triggerToast(`New Supplier "${formData.company}" created successfully!`);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingSupplier) {
      setSuppliersList(suppliersList.filter(s => s.id !== deletingSupplier.id));
      triggerToast(`Supplier "${deletingSupplier.company}" deleted.`);
      setDeletingSupplier(null);
    }
  };

  const handleExport = () => {
    triggerToast('Exporting verified supplier matrix to CSV...');
  };

  const handleImport = () => {
    triggerToast('Supplier CSV Import dialog initialized.');
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Pending': return 'warning';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Dynamic Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 1. Page Header & Primary Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Supplier Directory & Governance</h1>
          <p className="text-xs text-slate-500 mt-1">Manage third-party vendors, GST verification audit logs, and contract status.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {/* View Mode Switcher */}
          <div className="flex bg-white border border-slate-200/90 p-1 rounded-xl shadow-2xs">
            <button 
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-700'}`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-700'}`}
              title="Grid Cards View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          <Button onClick={handleImport} variant="outline" size="sm" className="gap-1.5">
            <Upload className="w-3.5 h-3.5 text-slate-500" /> Import CSV
          </Button>
          <Button onClick={handleExport} variant="outline" size="sm" className="gap-1.5">
            <Download className="w-3.5 h-3.5 text-slate-500" /> Export CSV
          </Button>
          <Button onClick={handleOpenAddModal} size="sm" className="gap-1.5 shadow-lg shadow-blue-600/30">
            <Plus className="w-4 h-4" /> Add Supplier
          </Button>
        </div>
      </div>

      {/* 2. Controls Bar: Live Search & Multi-Status Filters */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search company, GST or contact..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <Filter className="w-4 h-4 text-slate-400 mr-1 shrink-0" />
          {['All', 'Active', 'Pending', 'Under Review'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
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

      {/* 3. Main Data Content (Table View OR Grid Cards View) */}
      {filteredSuppliers.length === 0 ? (
        <EmptyState 
          icon={Building2}
          title="No Suppliers Found"
          description="There are no third-party vendors matching your current search or filter parameters."
          actionLabel="Clear Search Filters"
          onAction={() => { setSearchTerm(''); setStatusFilter('All'); }}
        />
      ) : viewMode === 'table' ? (
        /* TABLE VIEW */
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-5">Company</TableHead>
                <TableHead>GST Registration</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Onboarded</TableHead>
                <TableHead className="text-right px-5">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((sup) => (
                <TableRow key={sup.id}>
                  <TableCell className="px-5 font-bold text-slate-900">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 font-bold flex items-center justify-center border border-blue-100 shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-xs">{sup.company}</p>
                        <span className="text-[10px] text-slate-400 font-mono">{sup.id}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-slate-600 text-[11px]">{sup.gst}</TableCell>
                  <TableCell className="font-semibold text-slate-800">{sup.contact}</TableCell>
                  <TableCell className="text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> {sup.email}
                    </span>
                  </TableCell>
                  <TableCell className="text-slate-600 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> {sup.phone}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(sup.status)}>{sup.status}</Badge>
                  </TableCell>
                  <TableCell className="text-slate-500">{sup.createdDate}</TableCell>
                  <TableCell className="text-right px-5">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => setInspectingSupplier(sup)}
                        title="View Supplier Details Drawer" 
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleOpenEditModal(sup)}
                        title="Edit Supplier" 
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setDeletingSupplier(sup)}
                        title="Delete Supplier" 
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

          {/* 4. Pagination Bar Component */}
          <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/50">
            <span>Showing 1 to {filteredSuppliers.length} of {suppliersList.length} suppliers</span>
            <div className="flex items-center gap-2">
              <button disabled className="p-1.5 rounded-lg border border-slate-200 text-slate-300 cursor-not-allowed">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold">1</span>
              <button className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Card>
      ) : (
        /* GRID CARDS VIEW */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSuppliers.map((sup) => (
              <Card key={sup.id} className="p-6 card-hover flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 font-bold flex items-center justify-center border border-blue-100">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <Badge variant={getStatusBadgeVariant(sup.status)}>{sup.status}</Badge>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base leading-tight">{sup.company}</h3>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">GST: {sup.gst}</p>

                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="font-medium">Contact Person:</span>
                      <span className="font-bold text-slate-900">{sup.contact}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="font-medium">Email:</span>
                      <span className="text-blue-600 font-medium truncate max-w-[160px]">{sup.email}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
                  <span className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {sup.rating || '4.8'}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button onClick={() => setInspectingSupplier(sup)} variant="ghost" size="sm" className="h-8 text-xs">
                      View Details &rarr;
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination Bar for Grid View */}
          <Card className="px-5 py-4 flex items-center justify-between text-xs text-slate-500">
            <span>Showing 1 to {filteredSuppliers.length} of {suppliersList.length} suppliers</span>
            <div className="flex items-center gap-2">
              <button disabled className="p-1.5 rounded-lg border border-slate-200 text-slate-300 cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
              <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold">1</span>
              <button className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </Card>
        </div>
      )}

      {/* 5. Create / Edit Supplier Modal Form */}
      <Modal 
        isOpen={showAddModal || !!editingSupplier} 
        onClose={() => { setShowAddModal(false); setEditingSupplier(null); }} 
        title={editingSupplier ? `Edit Supplier Profile: ${editingSupplier.company}` : "Create New Third-Party Supplier"}
      >
        <form onSubmit={handleSaveSupplier} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Company Name</label>
            <input 
              type="text" 
              required
              value={formData.company} 
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              placeholder="e.g. AeroTech Global Systems" 
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">GST Registration Number</label>
            <input 
              type="text" 
              required
              value={formData.gst} 
              onChange={(e) => setFormData({ ...formData, gst: e.target.value })}
              placeholder="e.g. 27AAAAA0000A1Z5" 
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-mono" 
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Contact Lead</label>
              <input 
                type="text" 
                required
                value={formData.contact} 
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                placeholder="Sarah Jenkins" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Status Scope</label>
              <select 
                value={formData.status} 
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
              >
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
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
                placeholder="sarah@company.com" 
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

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <Button type="button" onClick={() => { setShowAddModal(false); setEditingSupplier(null); }} variant="outline" size="sm">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingSupplier ? "Save Changes" : "Create Supplier Account"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* 6. Supplier Details Drawer / Slide-Over Overlay */}
      {inspectingSupplier && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-md h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto border-l border-slate-200">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-600/30">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-none">{inspectingSupplier.company}</h3>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">ID: {inspectingSupplier.id}</span>
                  </div>
                </div>
                <button onClick={() => setInspectingSupplier(null)} className="p-1 text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
              </div>

              <div className="mt-6 space-y-6 text-xs">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Current Verification</span>
                    <Badge variant={getStatusBadgeVariant(inspectingSupplier.status)} className="mt-1">{inspectingSupplier.status}</Badge>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Vendor Score</span>
                    <span className="font-extrabold text-amber-500 text-sm mt-1 flex items-center justify-end gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {inspectingSupplier.rating || '4.9'} / 5.0
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2">Compliance & GST Metadata</h4>
                  <div className="bg-slate-50 p-3 rounded-xl space-y-2 text-slate-600">
                    <p className="flex justify-between"><strong>GST Registration:</strong> <span className="font-mono text-slate-900">{inspectingSupplier.gst}</span></p>
                    <p className="flex justify-between"><strong>ISO 27001 Audit:</strong> <span className="text-emerald-600 font-bold">Verified Compliant</span></p>
                    <p className="flex justify-between"><strong>Contract Onboarded:</strong> <span className="text-slate-800">{inspectingSupplier.createdDate}</span></p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2">Primary Contact Representative</h4>
                  <div className="space-y-2 text-slate-700">
                    <p className="flex items-center gap-2"><strong>Lead:</strong> {inspectingSupplier.contact}</p>
                    <p className="flex items-center gap-2"><strong>Email:</strong> <a href={`mailto:${inspectingSupplier.email}`} className="text-blue-600 underline">{inspectingSupplier.email}</a></p>
                    <p className="flex items-center gap-2"><strong>Phone:</strong> {inspectingSupplier.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-2">
              <Button onClick={() => setInspectingSupplier(null)} variant="outline" className="w-full">Close Drawer</Button>
              <Button onClick={() => { const s = inspectingSupplier; setInspectingSupplier(null); handleOpenEditModal(s); }} className="w-full">Edit Profile</Button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Delete Confirmation Dialog */}
      <Modal 
        isOpen={!!deletingSupplier} 
        onClose={() => setDeletingSupplier(null)} 
        title="Delete Supplier Account"
      >
        <div className="space-y-4 text-xs">
          <div className="flex items-center gap-3 p-3 bg-red-50 text-red-900 border border-red-200 rounded-2xl">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <p>Are you sure you want to remove <strong>{deletingSupplier?.company}</strong>? This will archive all contract audit records.</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => setDeletingSupplier(null)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleDeleteConfirm} variant="destructive" size="sm">Confirm Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
