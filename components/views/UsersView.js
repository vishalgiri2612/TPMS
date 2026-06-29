"use client";
import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  ShieldCheck, 
  UserPlus, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  Check, 
  AlertTriangle, 
  Camera, 
  Lock, 
  Key, 
  Smartphone, 
  Shield, 
  Clock, 
  Mail, 
  Phone, 
  Building, 
  Layers, 
  Sparkles,
  User as UserIcon
} from 'lucide-react';
import { mockUsers, mockActivities } from '../../lib/mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { Modal } from '../ui/Modal';
import { EmptyState } from '../ui/EmptyState';

export default function UsersView() {
  const [activeSubView, setActiveSubView] = useState('directory'); // 'directory' or 'profile'
  const [usersList, setUsersList] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  // Modals & Drawers
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [inspectingUser, setInspectingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);

  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Operations Manager',
    department: 'Supply Chain',
    status: 'Active',
    phone: '+1 (555) 000-0000'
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

  const filteredUsers = usersList
    .filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            u.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            u.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = roleFilter === 'All' || u.role === roleFilter;
      return matchesSearch && matchesRole;
    })
    .sort((a, b) => {
      let aVal = a[sortField] || '';
      let bVal = b[sortField] || '';
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });

  const handleOpenAddModal = () => {
    setFormData({
      name: '',
      email: '',
      role: 'Operations Manager',
      department: 'Supply Chain',
      status: 'Active',
      phone: '+1 (555) 998-1122'
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      status: user.status,
      phone: user.phone || '+1 (555) 000-0000'
    });
  };

  const handleSaveUser = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsersList(usersList.map(u => u.id === editingUser.id ? { ...u, ...formData } : u));
      setEditingUser(null);
      triggerToast(`User account "${formData.name}" updated successfully.`);
    } else {
      const newId = `USR-0${usersList.length + 1}`;
      const newAvatar = formData.name.split(' ').map(n => n[0]).join('').toUpperCase();
      const newUser = {
        id: newId,
        createdDate: new Date().toISOString().split('T')[0],
        avatar: newAvatar,
        loginHistory: [],
        ...formData
      };
      setUsersList([newUser, ...usersList]);
      setShowAddModal(false);
      triggerToast(`New User Account "${formData.name}" invited.`);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingUser) {
      setUsersList(usersList.filter(u => u.id !== deletingUser.id));
      triggerToast(`User "${deletingUser.name}" removed.`);
      setDeletingUser(null);
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Pending Invite': return 'warning';
      case 'On Leave': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Dynamic Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 1. View Switcher Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">User Identity & Access Governance</h1>
          <p className="text-xs text-slate-500 mt-1">Manage platform administrators, role-based permissions, and user security profiles.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-2xs">
          <button 
            onClick={() => setActiveSubView('directory')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubView === 'directory' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            User Directory & Access
          </button>
          <button 
            onClick={() => setActiveSubView('profile')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubView === 'profile' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            My Personal Profile
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: USER DIRECTORY & MANAGEMENT */}
      {activeSubView === 'directory' && (
        <div className="space-y-8">
          
          {/* User Dashboard KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            <Card className="p-5 flex items-center justify-between card-hover">
              <div>
                <span className="text-xs font-semibold text-slate-500 block">Total System Users</span>
                <span className="text-2xl font-bold text-slate-900 tracking-tight mt-1 block">{usersList.length}</span>
                <span className="text-[11px] text-slate-400 font-medium">Provisioned accounts</span>
              </div>
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><Users className="w-5 h-5" /></div>
            </Card>

            <Card className="p-5 flex items-center justify-between card-hover">
              <div>
                <span className="text-xs font-semibold text-slate-500 block">Active Users</span>
                <span className="text-2xl font-bold text-emerald-600 tracking-tight mt-1 block">{usersList.filter(u => u.status === 'Active').length}</span>
                <span className="text-[11px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">Authenticated</span>
              </div>
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl"><UserCheck className="w-5 h-5" /></div>
            </Card>

            <Card className="p-5 flex items-center justify-between card-hover">
              <div>
                <span className="text-xs font-semibold text-slate-500 block">Super Administrators</span>
                <span className="text-2xl font-bold text-purple-600 tracking-tight mt-1 block">2</span>
                <span className="text-[11px] text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded font-bold">Full Access</span>
              </div>
              <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl"><ShieldCheck className="w-5 h-5" /></div>
            </Card>

            <Card className="p-5 flex items-center justify-between card-hover">
              <div>
                <span className="text-xs font-semibold text-slate-500 block">Pending Invites</span>
                <span className="text-2xl font-bold text-amber-600 tracking-tight mt-1 block">{usersList.filter(u => u.status === 'Pending Invite').length}</span>
                <span className="text-[11px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-bold">Awaiting Signup</span>
              </div>
              <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl"><UserPlus className="w-5 h-5" /></div>
            </Card>
          </div>

          {/* Role Management & Permissions Checklist Matrix UI */}
          <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Role Governance & Permissions Matrix</h3>
                <p className="text-xs text-slate-500">Fine-grained access policy controls per enterprise role</p>
              </div>
              <Button onClick={() => triggerToast('Permissions security policy updated.')} variant="outline" size="sm">Save Role Matrix</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs mt-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="flex justify-between items-center"><h4 className="font-bold text-slate-900">Super Administrator</h4><Badge variant="purple">Full System</Badge></div>
                <div className="space-y-2 text-slate-600">
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked disabled className="accent-blue-600" /> Full System Control & API Access</label>
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked disabled className="accent-blue-600" /> Manage Corporate Users & Roles</label>
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked disabled className="accent-blue-600" /> Approve Supplier Contracts & Audits</label>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="flex justify-between items-center"><h4 className="font-bold text-slate-900">Operations Manager</h4><Badge variant="default">Manager Scope</Badge></div>
                <div className="space-y-2 text-slate-600">
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-blue-600" /> Dispatch & Track Cargo Freight</label>
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-blue-600" /> Manage Dealer Matrix Accounts</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="accent-blue-600" /> Export Financial Tax Ledgers</label>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="flex justify-between items-center"><h4 className="font-bold text-slate-900">Compliance Auditor</h4><Badge variant="secondary">Read Only</Badge></div>
                <div className="space-y-2 text-slate-600">
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-blue-600" /> Inspect ISO 27001 Supplier Audits</label>
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-blue-600" /> Generate Compliance PDF Reports</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="accent-blue-600" /> Modify User Accounts</label>
                </div>
              </div>
            </div>
          </Card>

          {/* Search, Filter, & Add User Controls */}
          <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search user name, email, or department..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Filter className="w-4 h-4 text-slate-400 mr-1 shrink-0" />
              {['All', 'Super Administrator', 'Procurement Lead', 'Logistics Manager'].map((role) => (
                <button
                  key={role}
                  onClick={() => setRoleFilter(role)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    roleFilter === role ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {role}
                </button>
              ))}
              <Button onClick={handleOpenAddModal} size="sm" className="gap-1.5 shadow-lg shadow-blue-600/30 ml-2">
                <Plus className="w-4 h-4" /> Invite User
              </Button>
            </div>
          </Card>

          {/* User Table Component */}
          {filteredUsers.length === 0 ? (
            <EmptyState 
              icon={Users}
              title="No Users Found"
              description="There are no user accounts matching your current search or role filter."
              actionLabel="Reset Filters"
              onAction={() => { setSearchTerm(''); setRoleFilter('All'); }}
            />
          ) : (
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead onClick={() => handleSort('name')} className="cursor-pointer hover:text-slate-900 px-5">
                      <div className="flex items-center gap-1">User <ArrowUpDown className="w-3 h-3" /></div>
                    </TableHead>
                    <TableHead onClick={() => handleSort('email')} className="cursor-pointer hover:text-slate-900">Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead onClick={() => handleSort('status')} className="cursor-pointer hover:text-slate-900">Status</TableHead>
                    <TableHead>Created Date</TableHead>
                    <TableHead className="text-right px-5">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell className="font-bold text-slate-900 px-5 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                          {u.avatar}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-xs">{u.name}</p>
                          <span className="text-[10px] text-slate-400 font-mono">{u.id}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-slate-700">{u.email}</TableCell>
                      <TableCell className="font-medium text-slate-800">{u.role}</TableCell>
                      <TableCell className="text-slate-600">{u.department}</TableCell>
                      <TableCell><Badge variant={getStatusBadgeVariant(u.status)}>{u.status}</Badge></TableCell>
                      <TableCell className="text-slate-500 text-[11px]">{u.createdDate}</TableCell>
                      <TableCell className="text-right px-5">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => setInspectingUser(u)} title="View User Details" className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"><Eye className="w-4 h-4" /></button>
                          <button onClick={() => handleOpenEditModal(u)} title="Edit User" className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => setDeletingUser(u)} title="Delete User" className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Pagination */}
              <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/50">
                <span>Showing 1 to {filteredUsers.length} of {usersList.length} user accounts</span>
                <div className="flex items-center gap-2">
                  <button disabled className="p-1.5 rounded-lg border border-slate-200 text-slate-300 cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
                  <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold">1</span>
                  <button className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* SUB-VIEW 2: MY PERSONAL PROFILE PAGE & SECURITY */}
      {activeSubView === 'profile' && (
        <div className="space-y-8 max-w-4xl mx-auto">
          
          {/* Profile Card Hero Banner */}
          <Card className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white p-6 md:p-8 rounded-3xl shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center gap-6">
            <div className="relative group">
              <div className="w-24 h-24 rounded-3xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-2xl shadow-2xl ring-4 ring-white/20">
                RS
              </div>
              {/* Avatar Upload UI */}
              <button 
                onClick={() => triggerToast('Avatar upload dialog initialized.')}
                className="absolute bottom-0 right-0 p-2 bg-slate-900 text-white rounded-xl shadow-lg hover:bg-blue-600 transition-colors border border-slate-700"
                title="Change Avatar"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-center sm:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="text-2xl font-bold">Ramadhir Singh</h2>
                <Badge variant="purple">Super Administrator</Badge>
              </div>
              <p className="text-slate-300 text-xs mt-1">ramadhir.singh@tpms.enterprise.io • Executive Office</p>
              <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-3 text-xs text-slate-400">
                <span>📍 Chicago, US</span>
                <span>📅 Member since May 2023</span>
              </div>
            </div>
          </Card>

          {/* Personal & Company Information Form Card */}
          <Card className="p-6 md:p-8 space-y-6 text-xs">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Personal & Corporate Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block font-semibold text-slate-700 mb-1">Full Name</label><input type="text" defaultValue="Ramadhir Singh" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" /></div>
              <div><label className="block font-semibold text-slate-700 mb-1">Corporate Email</label><input type="email" defaultValue="ramadhir.singh@tpms.enterprise.io" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block font-semibold text-slate-700 mb-1">Department</label><input type="text" defaultValue="Executive Office" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-semibold" /></div>
              <div><label className="block font-semibold text-slate-700 mb-1">Role Scope</label><input type="text" defaultValue="Super Administrator" readOnly className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl font-semibold text-slate-500" /></div>
            </div>
            <div className="pt-2 flex justify-end"><Button onClick={() => triggerToast('Personal profile updated successfully!')} size="sm">Save Profile Updates</Button></div>
          </Card>

          {/* Password Change Form & Two Factor Authentication UI */}
          <Card className="p-6 md:p-8 space-y-6 text-xs">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Password & Two-Factor Security</h3>
            
            <div className="space-y-4">
              <h4 className="font-bold text-slate-800">Password Change Form</h4>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block font-semibold text-slate-700 mb-1">Current Password</label><input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" /></div>
                <div><label className="block font-semibold text-slate-700 mb-1">New Password</label><input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" /></div>
              </div>
              <Button onClick={() => triggerToast('Password updated successfully.')} variant="outline" size="sm">Update Password</Button>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-4">
              <h4 className="font-bold text-slate-800">Two-Factor Authentication (TOTP 2FA)</h4>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900">Authenticator App 2FA Enabled</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Protect your administrative account with TOTP codes.</p>
                </div>
                <Button onClick={() => triggerToast('2FA reconfiguration dialog opened.')} size="sm" variant="secondary">Configure 2FA</Button>
              </div>
            </div>
          </Card>

          {/* Recent Login History Stream */}
          <Card className="p-6">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 mb-4">Recent Login History</h3>
            <div className="space-y-3 text-xs">
              {mockUsers[0].loginHistory.map((lh, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-4 h-4 text-blue-600 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800">{lh.device}</p>
                      <span className="text-[10px] text-slate-400">IP: {lh.ip} • {lh.location}</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold">{lh.time}</span>
                </div>
              ))}
            </div>
          </Card>

        </div>
      )}

      {/* 4. Create & Edit User Modal Form */}
      <Modal 
        isOpen={showAddModal || !!editingUser} 
        onClose={() => { setShowAddModal(false); setEditingUser(null); }} 
        title={editingUser ? `Edit User Account: ${editingUser.name}` : "Invite New Corporate User"}
      >
        <form onSubmit={handleSaveUser} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
            <input 
              type="text" 
              required
              value={formData.name} 
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Ramadhir Singh" 
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Corporate Email Address</label>
            <input 
              type="email" 
              required
              value={formData.email} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="ramadhir.singh@tpms.enterprise.io" 
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Role Scope</label>
              <select 
                value={formData.role} 
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
              >
                <option value="Super Administrator">Super Administrator</option>
                <option value="Procurement Lead">Procurement Lead</option>
                <option value="Logistics Manager">Logistics Manager</option>
                <option value="Compliance Specialist">Compliance Specialist</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Department</label>
              <input 
                type="text" 
                required
                value={formData.department} 
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                placeholder="Executive Office" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-semibold" 
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <Button type="button" onClick={() => { setShowAddModal(false); setEditingUser(null); }} variant="outline" size="sm">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingUser ? "Save User Profile" : "Send Account Invitation"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* 5. View User Details Drawer */}
      {inspectingUser && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-md h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto border-l border-slate-200">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold shadow-md">
                    {inspectingUser.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-none">{inspectingUser.name}</h3>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">ID: {inspectingUser.id}</span>
                  </div>
                </div>
                <button onClick={() => setInspectingUser(null)} className="p-1 text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
              </div>

              <div className="mt-6 space-y-4 text-xs">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <p className="flex justify-between"><strong>Role Scope:</strong> <span className="font-semibold text-blue-600">{inspectingUser.role}</span></p>
                  <p className="flex justify-between"><strong>Department:</strong> <span className="text-slate-800">{inspectingUser.department}</span></p>
                  <p className="flex justify-between"><strong>Email:</strong> <span className="text-slate-800">{inspectingUser.email}</span></p>
                  <p className="flex justify-between"><strong>Status:</strong> <Badge variant={getStatusBadgeVariant(inspectingUser.status)}>{inspectingUser.status}</Badge></p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-2">
              <Button onClick={() => setInspectingUser(null)} variant="outline" className="w-full">Close Drawer</Button>
              <Button onClick={() => { const u = inspectingUser; setInspectingUser(null); handleOpenEditModal(u); }} className="w-full">Edit Account</Button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Delete User Modal */}
      <Modal 
        isOpen={!!deletingUser} 
        onClose={() => setDeletingUser(null)} 
        title="Delete User Account"
      >
        <div className="space-y-4 text-xs">
          <div className="flex items-center gap-3 p-3 bg-red-50 text-red-900 border border-red-200 rounded-2xl">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <p>Are you sure you want to delete user account <strong>{deletingUser?.name}</strong>? Access will be revoked immediately.</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => setDeletingUser(null)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleDeleteConfirm} variant="destructive" size="sm">Confirm Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
