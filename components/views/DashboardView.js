"use client";
import React, { useState } from 'react';
import { 
  Building2, 
  Store, 
  Truck, 
  Clock, 
  CheckCircle2, 
  Megaphone, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  ChevronRight,
  Calendar as CalendarIcon,
  Plus,
  Download,
  Bell,
  Check,
  ShieldCheck,
  Zap,
  Filter,
  ArrowRight,
  UserPlus
} from 'lucide-react';
import { 
  mockStats, 
  mockChartData, 
  mockActivities, 
  mockNotifications, 
  mockCalendarEvents, 
  mockRecentRequests 
} from '../../lib/mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';

export default function DashboardView({ setActiveTab }) {
  const [selectedCalendarDay, setSelectedCalendarDay] = useState(27);

  const statsList = [
    { title: 'Total Suppliers', data: mockStats.totalSuppliers, icon: Building2, color: 'text-blue-600 bg-blue-50', link: 'suppliers' },
    { title: 'Total Dealers', data: mockStats.totalDealers, icon: Store, color: 'text-indigo-600 bg-indigo-50', link: 'dealers' },
    { title: 'Total Shipments', data: mockStats.totalShipments, icon: Truck, color: 'text-emerald-600 bg-emerald-50', link: 'shipments' },
    { title: 'Pending Requests', data: mockStats.pendingRequests, icon: Clock, color: 'text-amber-600 bg-amber-50', link: 'suppliers' },
    { title: 'Completed Requests', data: mockStats.completedRequests, icon: CheckCircle2, color: 'text-teal-600 bg-teal-50', link: 'reports' },
    { title: 'Active Campaigns', data: mockStats.activeCampaigns, icon: Megaphone, color: 'text-purple-600 bg-purple-50', link: 'marketing' },
    { title: 'ARR Revenue', data: mockStats.revenue, icon: DollarSign, color: 'text-blue-600 bg-blue-50', link: 'reports' },
    { title: 'Monthly Growth', data: mockStats.monthlyGrowth, icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50', link: 'dashboard' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* 1. Header Banner & Quick Actions Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold border border-blue-500/30">
            Enterprise Operational Suite
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-2">Executive Command Dashboard</h1>
          <p className="text-slate-300 text-xs mt-1">Real-time telemetry across suppliers, dealer fulfillment nodes, and revenue logistics.</p>
        </div>

        {/* Quick Actions Panel */}
        <div className="relative z-10 flex flex-wrap gap-2.5 shrink-0">
          <Button onClick={() => setActiveTab('suppliers')} size="sm" className="gap-1.5 shadow-lg shadow-blue-600/30">
            <Plus className="w-3.5 h-3.5" /> Add Supplier
          </Button>
          <Button onClick={() => setActiveTab('shipments')} variant="secondary" size="sm" className="gap-1.5">
            <Truck className="w-3.5 h-3.5 text-blue-400" /> Dispatch Freight
          </Button>
          <Button onClick={() => setActiveTab('users')} variant="outline" size="sm" className="gap-1.5 bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700">
            <UserPlus className="w-3.5 h-3.5 text-slate-300" /> Invite Partner
          </Button>
        </div>
      </div>

      {/* 2. Top Statistic Cards (Grid of 8) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-900 text-base">Key Performance Indicators</h3>
          <span className="text-xs text-slate-500 font-medium">Updated 2 mins ago</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card 
                key={idx} 
                onClick={() => setActiveTab(stat.link)}
                className="p-5 card-hover cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-500">{stat.title}</span>
                  <div className={`p-2.5 rounded-xl ${stat.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <div className="text-2xl font-bold text-slate-900 tracking-tight">{stat.data.value}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`inline-flex items-center text-xs font-bold px-1.5 py-0.5 rounded-md ${
                      stat.data.isPositive ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'
                    }`}>
                      {stat.data.isPositive ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                      {stat.data.change}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">{stat.data.subtext}</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* 3. Main Analytics & Charts Section (Shipment Overview & Dealer Growth) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Shipment Overview Chart Card */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Shipment Overview & Analytics</h3>
              <p className="text-xs text-slate-500">Monthly breakdown of completed and in-transit freight shipments</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Delivered
              </span>
              <span className="flex items-center gap-1.5 font-medium text-slate-600 ml-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" /> In Transit
              </span>
            </div>
          </div>

          {/* High-Impact Responsive Vector SVG Chart */}
          <div className="relative w-full h-72">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 600 220">
              <defs>
                <linearGradient id="deliveredGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="transitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818CF8" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#818CF8" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <line x1="40" y1="30" x2="580" y2="30" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="40" y1="80" x2="580" y2="80" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="40" y1="130" x2="580" y2="130" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="40" y1="180" x2="580" y2="180" stroke="#E2E8F0" strokeWidth="1" />

              <text x="30" y="34" fill="#94A3B8" fontSize="10" textAnchor="end">5k</text>
              <text x="30" y="84" fill="#94A3B8" fontSize="10" textAnchor="end">3.5k</text>
              <text x="30" y="134" fill="#94A3B8" fontSize="10" textAnchor="end">2k</text>
              <text x="30" y="184" fill="#94A3B8" fontSize="10" textAnchor="end">0</text>

              <path d="M 50 110 Q 150 90, 250 70 T 450 40 L 550 20 L 550 180 L 50 180 Z" fill="url(#deliveredGrad)" />
              <path d="M 50 110 Q 150 90, 250 70 T 450 40 L 550 20" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 50 165 Q 150 160, 250 155 T 450 145 L 550 140 L 550 180 L 50 180 Z" fill="url(#transitGrad)" />
              <path d="M 50 165 Q 150 160, 250 155 T 450 145 L 550 140" fill="none" stroke="#818CF8" strokeWidth="2.5" strokeDasharray="4 4" />

              {[
                { x: 50, month: 'Jan', y: 110 }, 
                { x: 150, month: 'Feb', y: 90 }, 
                { x: 250, month: 'Mar', y: 70 },
                { x: 350, month: 'Apr', y: 55 }, 
                { x: 450, month: 'May', y: 40 }, 
                { x: 550, month: 'Jun', y: 20 },
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />
                  <text x={pt.x} y="202" fill="#64748B" fontSize="11" fontWeight="600" textAnchor="middle">{pt.month}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* Dealer Growth Chart Card */}
        <Card className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-base">Dealer Growth</h3>
              <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="w-4 h-4" /></button>
            </div>
            <p className="text-xs text-slate-500 mb-6">Active vs newly onboarded enterprise dealer nodes.</p>
            
            <div className="relative w-full h-60">
              <svg className="w-full h-full" viewBox="0 0 300 180">
                <line x1="20" y1="150" x2="280" y2="150" stroke="#E2E8F0" strokeWidth="1" />
                {[
                  { region: 'NA', active: 130, new: 40, x: 40 },
                  { region: 'EU', active: 95, new: 30, x: 105 },
                  { region: 'APAC', active: 75, new: 45, x: 170 },
                  { region: 'LATAM', active: 40, new: 18, x: 235 },
                ].map((bar, i) => (
                  <g key={i}>
                    <rect x={bar.x} y={150 - bar.active} width="16" height={bar.active} fill="#0F172A" rx="4" />
                    <rect x={bar.x + 19} y={150 - bar.new} width="16" height={bar.new} fill="#2563EB" rx="4" />
                    <text x={bar.x + 17} y="168" fill="#64748B" fontSize="10" fontWeight="600" textAnchor="middle">{bar.region}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <Button onClick={() => setActiveTab('dealers')} variant="outline" size="sm" className="w-full mt-4 gap-1">
            <span>View Dealer Matrix</span> <ChevronRight className="w-4 h-4" />
          </Button>
        </Card>

      </div>

      {/* 4. Middle Row: Supplier Growth & Revenue Analytics Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Supplier Growth Metrics */}
        <Card className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Supplier Onboarding Growth</h3>
              <p className="text-xs text-slate-500">Verified third-party vendor compliance rate</p>
            </div>
            <Badge variant="success">+12.5% MoM</Badge>
          </div>
          <div className="space-y-4 text-xs mt-6">
            <div>
              <div className="flex justify-between font-semibold mb-1.5">
                <span className="text-slate-700">ISO 27001 Security Audit Cleared</span>
                <span className="text-blue-600 font-bold">94%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full w-[94%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-semibold mb-1.5">
                <span className="text-slate-700">GST Registration Verified</span>
                <span className="text-emerald-600 font-bold">98%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full w-[98%]" />
              </div>
            </div>
          </div>
        </Card>

        {/* Revenue ARR Breakdown */}
        <Card className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Revenue & ARR Target</h3>
              <p className="text-xs text-slate-500">Logistics revenue vs target benchmarks</p>
            </div>
            <Badge variant="purple">$4.82M ARR</Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Quarter</span>
              <span className="text-xl font-extrabold text-slate-900 mt-1 block">$1.42M</span>
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 mt-1"><ArrowUpRight className="w-3 h-3" /> 18% over target</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Avg Contract Value</span>
              <span className="text-xl font-extrabold text-slate-900 mt-1 block">$48.5K</span>
              <span className="text-[10px] text-blue-600 font-bold flex items-center gap-0.5 mt-1"><Check className="w-3 h-3" /> Annual renewal</span>
            </div>
          </div>
        </Card>

      </div>

      {/* 5. Bottom 3-Column Section: Recent Requests, Calendar, & Notifications / Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Actionable Recent Requests Table */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Recent Requests & Approvals</h3>
              <p className="text-xs text-slate-500">Action items requiring administrator sign-off</p>
            </div>
            <Button onClick={() => setActiveTab('suppliers')} variant="ghost" size="sm">View All &rarr;</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request ID</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRecentRequests.map((req) => (
                <TableRow key={req.id}>
                  <TableCell className="font-mono font-bold text-blue-600">{req.id}</TableCell>
                  <TableCell className="font-bold text-slate-900">{req.company}</TableCell>
                  <TableCell className="text-slate-600">{req.type}</TableCell>
                  <TableCell>
                    <Badge variant={req.priority === 'High' ? 'danger' : req.priority === 'Medium' ? 'warning' : 'secondary'}>
                      {req.priority}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" className="h-7 px-3 text-[11px]">Approve</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {/* Interactive Calendar & Schedule Widget */}
        <Card className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-blue-600" /> Audit Schedule
              </h3>
              <span className="text-xs font-semibold text-blue-600">June 2026</span>
            </div>

            {/* Calendar Mini Grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-400 mb-2">
              <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-700">
              {[22, 23, 24, 25, 26, 27, 28].map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedCalendarDay(day)}
                  className={`py-1.5 rounded-xl transition-all ${
                    selectedCalendarDay === day 
                      ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/20' 
                      : 'hover:bg-slate-100'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Upcoming Events for Selected Day */}
            <div className="mt-6 space-y-2.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Upcoming Events</span>
              {mockCalendarEvents.map((evt) => (
                <div key={evt.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-800">{evt.title}</p>
                    <span className="text-[10px] text-slate-400">{evt.time}</span>
                  </div>
                  <Badge variant={evt.type === 'audit' ? 'danger' : 'default'}>{evt.type}</Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>

      </div>

      {/* 6. Recent Notifications & Recent Activity Stream Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Recent Notifications Widget */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-600" /> Recent Notifications
            </h3>
            <Button onClick={() => setActiveTab('notifications')} variant="ghost" size="sm">View Feed &rarr;</Button>
          </div>
          <div className="space-y-3">
            {mockNotifications.slice(0, 3).map((n) => (
              <div key={n.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex gap-3 text-xs">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-600 shrink-0" />
                <div>
                  <p className="font-bold text-slate-800">{n.title}</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">{n.message}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity Audit Stream Widget */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 text-base">Recent Audit Activity</h3>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          </div>
          <div className="space-y-4">
            {mockActivities.slice(0, 3).map((act) => (
              <div key={act.id} className="flex gap-3 text-xs">
                <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 font-bold text-slate-700">
                  {act.user.charAt(0)}
                </div>
                <div>
                  <p className="text-slate-800 leading-snug">
                    <span className="font-bold text-slate-900">{act.user}</span> {act.action}
                  </p>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </div>
  );
}
