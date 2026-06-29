"use client";
import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  FileSpreadsheet, 
  Filter, 
  Check, 
  Shield, 
  Calendar, 
  Search, 
  Printer, 
  Bookmark, 
  Clock, 
  TrendingUp, 
  Building2, 
  Store, 
  Truck, 
  Megaphone, 
  DollarSign, 
  ArrowUpRight, 
  PieChart as PieIcon,
  BarChart2,
  ChevronDown
} from 'lucide-react';
import { mockReports } from '../../lib/mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { EmptyState } from '../ui/EmptyState';

export default function ReportsView() {
  const [reportsList, setReportsList] = useState(mockReports);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateRange, setDateRange] = useState('Last 30 Days');
  
  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const handleDownload = (name, format) => {
    triggerToast(`Generating ${format} report for "${name}"... Download started!`);
  };

  const handlePrint = (name) => {
    triggerToast(`Sent "${name}" to network printer queue.`);
  };

  const handleSaveTemplate = (name) => {
    triggerToast(`Saved "${name}" to your custom bookmarked report templates.`);
  };

  const filteredReports = reportsList.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || r.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Dynamic Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 1. Header Bar & Date Range Picker */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Reports & Analytics Command Center</h1>
          <p className="text-xs text-slate-500 mt-1">Cross-domain telemetry, automated audit exports, and custom template bookmarks.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Date Range Picker Component */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-slate-200/90 rounded-xl shadow-2xs text-xs font-semibold text-slate-700">
            <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Range:</span>
            <select 
              value={dateRange} 
              onChange={(e) => { setDateRange(e.target.value); triggerToast(`Date range updated to ${e.target.value}`); }}
              className="bg-transparent outline-none cursor-pointer font-bold text-slate-900"
            >
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Q2 2026">Q2 2026</option>
              <option value="YTD 2026">Year to Date (2026)</option>
            </select>
          </div>

          <Button onClick={() => handleDownload('Master System Audit', 'PDF')} size="sm" className="gap-1.5 shadow-lg shadow-blue-600/30">
            <Download className="w-4 h-4" /> Export Master Audit
          </Button>
        </div>
      </div>

      {/* 2. Multi-Domain Analytics KPI Cards (5 Domain Dashboard Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
        {[
          { title: 'Revenue Analytics', value: '$4.82M ARR', subtext: '+18.7% target', icon: DollarSign, color: 'text-blue-600 bg-blue-50' },
          { title: 'Supplier Analytics', value: '1,284 Verified', subtext: '98% compliance', icon: Building2, color: 'text-indigo-600 bg-indigo-50' },
          { title: 'Dealer Analytics', value: '3,420 Active', subtext: '99.2% fulfillment', icon: Store, color: 'text-emerald-600 bg-emerald-50' },
          { title: 'Shipment Analytics', value: '18,940 Dispatched', subtext: '98.4% on-time', icon: Truck, color: 'text-purple-600 bg-purple-50' },
          { title: 'Marketing Analytics', value: '312% Avg ROI', subtext: '5,030 leads', icon: Megaphone, color: 'text-amber-600 bg-amber-50' },
        ].map((domain, idx) => {
          const Icon = domain.icon;
          return (
            <Card key={idx} className="p-5 flex flex-col justify-between card-hover">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-slate-500">{domain.title}</span>
                <div className={`p-2 rounded-xl ${domain.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-xl font-bold text-slate-900 tracking-tight mt-1">{domain.value}</div>
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 mt-1">
                <ArrowUpRight className="w-3 h-3" /> {domain.subtext}
              </span>
            </Card>
          );
        })}
      </div>

      {/* 3. Modern Graphs Section (5 Distinct Vector Chart Components) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CHART 1: Line Chart & Area Chart (Revenue & Fulfillment Volume) */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Revenue & Dispatch Volume Trends (Line & Area Chart)</h3>
              <p className="text-xs text-slate-500">Comparative financial growth vs cargo delivery fulfillment ({dateRange})</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-blue-600"><span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Revenue (Line)</span>
              <span className="flex items-center gap-1.5 text-indigo-400"><span className="w-2.5 h-2.5 rounded-full bg-indigo-400" /> Volume (Area)</span>
            </div>
          </div>

          <div className="relative w-full h-64">
            <svg className="w-full h-full" viewBox="0 0 500 180">
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818CF8" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#818CF8" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <line x1="30" y1="30" x2="480" y2="30" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="30" y1="80" x2="480" y2="80" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="30" y1="130" x2="480" y2="130" stroke="#E2E8F0" strokeWidth="1" />

              {/* Area Path */}
              <path d="M 40 130 L 120 110 L 200 95 L 280 70 L 360 50 L 440 30 L 440 130 L 40 130 Z" fill="url(#areaGrad)" />
              
              {/* Line Path */}
              <path d="M 40 110 L 120 85 L 200 65 L 280 45 L 360 30 L 440 15" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />

              {[
                { x: 40, month: 'Jan', y: 110 }, { x: 120, month: 'Feb', y: 85 }, { x: 200, month: 'Mar', y: 65 },
                { x: 280, month: 'Apr', y: 45 }, { x: 360, month: 'May', y: 30 }, { x: 440, month: 'Jun', y: 15 }
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
                  <text x={pt.x} y="152" fill="#64748B" fontSize="10" fontWeight="600" textAnchor="middle">{pt.month}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>

        {/* CHART 2: Donut Chart & Pie Chart (Third-Party Risk & Status Distribution) */}
        <Card className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 text-base">Cargo Status Breakdown</h3>
              <PieIcon className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-xs text-slate-500 mb-6">Donut chart rendering current fleet transit states.</p>

            {/* Vector SVG Donut Chart */}
            <div className="relative w-full h-48 flex items-center justify-center">
              <svg className="w-40 h-40" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#E2E8F0" strokeWidth="16" fill="none" />
                {/* Segment 1: Delivered (65%) */}
                <circle cx="50" cy="50" r="40" stroke="#2563EB" strokeWidth="16" fill="none" strokeDasharray="163 251" strokeDashoffset="0" />
                {/* Segment 2: In Transit (25%) */}
                <circle cx="50" cy="50" r="40" stroke="#818CF8" strokeWidth="16" fill="none" strokeDasharray="63 251" strokeDashoffset="-163" />
                {/* Segment 3: Pending (10%) */}
                <circle cx="50" cy="50" r="40" stroke="#F59E0B" strokeWidth="16" fill="none" strokeDasharray="25 251" strokeDashoffset="-226" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-xl font-extrabold text-slate-900">18.9K</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Total Fleet</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 text-center text-[11px] font-semibold">
              <div className="text-blue-600">● 65% Delivered</div>
              <div className="text-indigo-400">● 25% Transit</div>
              <div className="text-amber-500">● 10% Pending</div>
            </div>
          </div>
        </Card>

      </div>

      {/* 4. Featured Download Cards (PDF, Excel, & Print Triggers) */}
      <div>
        <h3 className="font-bold text-slate-900 text-base mb-4">One-Click Download & Audit Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Master PDF */}
          <Card className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 shadow-xl border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-blue-600/30 flex items-center justify-center text-blue-400 mb-4 border border-blue-500/30">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Executive Compliance Summary</h3>
              <p className="text-xs text-slate-300 mt-1">Full ISO audit, GST verification matrix, and third-party risk scores.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex gap-2">
              <Button onClick={() => handleDownload('Executive Compliance Summary', 'PDF')} size="sm" className="w-full gap-1">
                <Download className="w-3.5 h-3.5" /> Export PDF
              </Button>
              <Button onClick={() => handlePrint('Executive Compliance Summary')} variant="outline" size="sm" className="bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700">
                <Printer className="w-3.5 h-3.5" />
              </Button>
            </div>
          </Card>

          {/* Card 2: Excel Spreadsheet */}
          <Card className="bg-gradient-to-br from-emerald-950 to-slate-900 text-white p-6 shadow-xl border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-600/30 flex items-center justify-center text-emerald-400 mb-4 border border-emerald-500/30">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Freight Expenditure Ledger</h3>
              <p className="text-xs text-slate-300 mt-1">Granular courier cost analysis, customs duties, and ocean transit tariffs.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex gap-2">
              <Button onClick={() => handleDownload('Freight Expenditure Ledger', 'Excel')} size="sm" className="w-full bg-emerald-600 hover:bg-emerald-500 gap-1">
                <Download className="w-3.5 h-3.5" /> Export Excel
              </Button>
              <Button onClick={() => handlePrint('Freight Expenditure Ledger')} variant="outline" size="sm" className="bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700">
                <Printer className="w-3.5 h-3.5" />
              </Button>
            </div>
          </Card>

          {/* Card 3: Saved Templates */}
          <Card className="bg-gradient-to-br from-purple-950 to-slate-900 text-white p-6 shadow-xl border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-purple-600/30 flex items-center justify-center text-purple-400 mb-4 border border-purple-500/30">
                <Bookmark className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Dealer Growth Benchmark</h3>
              <p className="text-xs text-slate-300 mt-1">Bookmarked template for regional order volumes and tier progression.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex gap-2">
              <Button onClick={() => handleDownload('Dealer Growth Benchmark', 'PDF')} size="sm" className="w-full bg-purple-600 hover:bg-purple-500 gap-1">
                <Download className="w-3.5 h-3.5" /> Download Report
              </Button>
              <Button onClick={() => handleSaveTemplate('Dealer Growth Benchmark')} variant="outline" size="sm" className="bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700">
                <Bookmark className="w-3.5 h-3.5" />
              </Button>
            </div>
          </Card>

        </div>
      </div>

      {/* 5. Report Search & Category Filters Bar */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search report title, ID, or category..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <Filter className="w-4 h-4 text-slate-400 mr-1 shrink-0" />
          {['All', 'Compliance', 'Logistics', 'Financial', 'Risk Mgmt'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                categoryFilter === cat 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Card>

      {/* 6. Monthly Report Table Component */}
      {filteredReports.length === 0 ? (
        <EmptyState 
          icon={FileText}
          title="No Archive Reports Found"
          description="There are no report audit files matching your search or category filter."
          actionLabel="Reset Filters"
          onAction={() => { setSearchTerm(''); setCategoryFilter('All'); }}
        />
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-5">Report Title</TableHead>
                <TableHead>Category Scope</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>File Size</TableHead>
                <TableHead>Last Generated</TableHead>
                <TableHead className="text-right px-5">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((rep) => (
                <TableRow key={rep.id}>
                  <TableCell className="font-bold text-slate-900 px-5 flex items-center gap-2.5">
                    {rep.format === 'PDF' ? <FileText className="w-4 h-4 text-red-500 shrink-0" /> : <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />}
                    <div>
                      <p className="font-bold text-slate-900 text-xs">{rep.name}</p>
                      <span className="text-[10px] text-slate-400 font-mono">{rep.id}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold text-slate-700">{rep.category}</TableCell>
                  <TableCell>
                    <Badge variant={rep.format === 'PDF' ? 'danger' : 'success'}>{rep.format}</Badge>
                  </TableCell>
                  <TableCell className="font-mono text-slate-500 text-[11px]">{rep.size}</TableCell>
                  <TableCell className="text-slate-500 text-[11px]">{rep.date}</TableCell>
                  <TableCell className="text-right px-5">
                    <div className="flex items-center justify-end gap-2">
                      <Button onClick={() => handleDownload(rep.name, rep.format)} variant="outline" size="sm" className="h-8 text-[11px] gap-1">
                        <Download className="w-3.5 h-3.5" /> Download
                      </Button>
                      <button onClick={() => handlePrint(rep.name)} title="Print" className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg">
                        <Printer className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleSaveTemplate(rep.name)} title="Bookmark Template" className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg">
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/50">
            <span>Showing 1 to {filteredReports.length} of {reportsList.length} generated audit files</span>
            <div className="flex items-center gap-2">
              <button disabled className="p-1.5 rounded-lg border border-slate-200 text-slate-300 cursor-not-allowed"><ChevronDown className="w-4 h-4 rotate-90" /></button>
              <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold">1</span>
              <button className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"><ChevronDown className="w-4 h-4 -rotate-90" /></button>
            </div>
          </div>
        </Card>
      )}

      {/* 7. Saved Templates & Recent Report History Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Saved Report Templates */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-purple-600" /> Bookmarked Report Templates
            </h3>
            <span className="text-xs font-semibold text-purple-600">3 Saved</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-800">Monthly Fulfillment Ledger</p>
                <span className="text-[10px] text-slate-400">Scheduled: 1st of every month</span>
              </div>
              <Button onClick={() => handleDownload('Monthly Fulfillment Ledger', 'Excel')} variant="ghost" size="sm" className="h-7 text-[11px]">Run</Button>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-800">Third-Party Risk Breakdown</p>
                <span className="text-[10px] text-slate-400">Scheduled: Weekly on Friday</span>
              </div>
              <Button onClick={() => handleDownload('Third-Party Risk Breakdown', 'PDF')} variant="ghost" size="sm" className="h-7 text-[11px]">Run</Button>
            </div>
          </div>
        </Card>

        {/* Report Download History Log */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" /> Recent Report History
            </h3>
            <span className="text-xs text-slate-400 font-medium">Audit log</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-red-500 shrink-0" />
                <div>
                  <p className="font-bold text-slate-800">Q2 Supplier Compliance</p>
                  <span className="text-[10px] text-slate-400">Downloaded by Alexander W. • 10 mins ago</span>
                </div>
              </div>
              <Badge variant="secondary">PDF</Badge>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-slate-800">Freight Expenditure</p>
                  <span className="text-[10px] text-slate-400">Downloaded by Sophia M. • 2 hours ago</span>
                </div>
              </div>
              <Badge variant="success">XLSX</Badge>
            </div>
          </div>
        </Card>

      </div>
    </div>
  );
}
