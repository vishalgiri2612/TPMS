export const mockStats = {
  totalSuppliers: { value: "1,284", change: "+12.5%", isPositive: true, subtext: "vs last month" },
  totalDealers: { value: "3,420", change: "+8.3%", isPositive: true, subtext: "vs last month" },
  totalShipments: { value: "18,940", change: "+15.2%", isPositive: true, subtext: "vs last month" },
  pendingRequests: { value: "42", change: "-5.1%", isPositive: true, subtext: "requires review" },
  completedRequests: { value: "1,850", change: "+22.4%", isPositive: true, subtext: "this quarter" },
  activeCampaigns: { value: "28", change: "+4", isPositive: true, subtext: "currently active" },
  revenue: { value: "$4.82M", change: "+18.7%", isPositive: true, subtext: "ARR growth" },
  monthlyGrowth: { value: "14.2%", change: "+2.1%", isPositive: true, subtext: "month over month" }
};

export const mockChartData = {
  shipmentOverview: [
    { month: "Jan", delivered: 2400, inTransit: 400, delayed: 80 },
    { month: "Feb", delivered: 2800, inTransit: 500, delayed: 60 },
    { month: "Mar", delivered: 3200, inTransit: 600, delayed: 40 },
    { month: "Apr", delivered: 3700, inTransit: 450, delayed: 50 },
    { month: "May", delivered: 4100, inTransit: 700, delayed: 30 },
    { month: "Jun", delivered: 4800, inTransit: 850, delayed: 25 },
  ],
  revenueTrend: [
    { month: "Jan", revenue: 320000, target: 300000 },
    { month: "Feb", revenue: 380000, target: 350000 },
    { month: "Mar", revenue: 450000, target: 400000 },
    { month: "Apr", revenue: 520000, target: 480000 },
    { month: "May", revenue: 610000, target: 550000 },
    { month: "Jun", revenue: 750000, target: 650000 },
  ],
  dealerGrowth: [
    { region: "North America", active: 1400, new: 210 },
    { region: "Europe", active: 980, new: 145 },
    { region: "Asia Pacific", active: 720, new: 180 },
    { region: "Latin America", active: 320, new: 65 },
  ],
  marketingPerformance: [
    { campaign: "Q2 Dealer Summit", spend: 45000, leads: 1200, roi: "340%" },
    { campaign: "Supplier Onboarding Hub", spend: 28000, leads: 850, roi: "280%" },
    { campaign: "Global Logistics Promo", spend: 62000, leads: 2100, roi: "410%" },
    { campaign: "Enterprise Loyalty Rewards", spend: 35000, leads: 940, roi: "310%" },
  ]
};

export const mockSuppliers = [
  { id: "SUP-101", company: "AeroTech Components", gst: "27AAAAA0000A1Z5", contact: "Sarah Jenkins", email: "sarah@aerotech.io", phone: "+1 (555) 234-5678", status: "Active", rating: 4.9, createdDate: "2024-01-15" },
  { id: "SUP-102", company: "Apex Logistics Ltd", gst: "29BBBBB1111B2Z6", contact: "David Chen", email: "d.chen@apexlog.com", phone: "+1 (555) 876-5432", status: "Active", rating: 4.7, createdDate: "2024-02-01" },
  { id: "SUP-103", company: "Nexus Electronics", gst: "07CCCCC2222C3Z7", contact: "Marcus Vance", email: "m.vance@nexuselec.com", phone: "+44 20 7946 0912", status: "Pending", rating: 4.2, createdDate: "2024-03-10" },
  { id: "SUP-104", company: "Global Polymer Solutions", gst: "19DDDDD3333D4Z8", contact: "Elena Rostova", email: "elena@globalpolymer.com", phone: "+49 30 123456", status: "Active", rating: 4.8, createdDate: "2023-11-20" },
  { id: "SUP-105", company: "Vanguard Materials Corp", gst: "33EEEEE4444E5Z9", contact: "Robert Sterling", email: "r.sterling@vanguard.org", phone: "+1 (555) 345-6789", status: "Under Review", rating: 3.9, createdDate: "2024-04-05" },
  { id: "SUP-106", company: "Horizon Freight Services", gst: "06FFFFF5555F6Z0", contact: "Amara Patel", email: "amara@horizonfreight.com", phone: "+91 98765 43210", status: "Active", rating: 4.6, createdDate: "2023-09-18" },
];

export const mockDealers = [
  { 
    id: "DLR-801", 
    dealerName: "Apex Distribution Network", 
    company: "Apex Global Corp", 
    contact: "James Wilson", 
    email: "j.wilson@apexdist.com", 
    phone: "+1 (555) 234-8901",
    assignedExecutive: "Sophia Martinez",
    status: "Active",
    createdDate: "2024-01-12",
    tier: "Platinum Tier",
    location: "Chicago, IL",
    activeOrders: 34,
    revenueGenerated: "$1.24M",
    fulfillmentRate: "99.2%",
    timeline: [
      { action: "Quarterly Partner Review Completed", date: "2026-06-20", by: "Sophia Martinez" },
      { action: "Tier Upgraded to Platinum", date: "2026-03-15", by: "Alexander Wright" },
      { action: "Initial Dealer Onboarding Approved", date: "2024-01-12", by: "System Security" }
    ]
  },
  { 
    id: "DLR-802", 
    dealerName: "Metro Supply Chain", 
    company: "Metro Holdings Ltd", 
    contact: "Linda Garcia", 
    email: "linda@metrosupply.com", 
    phone: "+1 (555) 876-1234",
    assignedExecutive: "Jonathan Vance",
    status: "Active",
    createdDate: "2024-02-18",
    tier: "Gold Tier",
    location: "New York, NY",
    activeOrders: 19,
    revenueGenerated: "$840K",
    fulfillmentRate: "97.8%",
    timeline: [
      { action: "Marketing Campaign Lead Dispatched", date: "2026-06-24", by: "Jonathan Vance" },
      { action: "Contract Renewal Signed", date: "2025-02-18", by: "Sophia Martinez" }
    ]
  },
  { 
    id: "DLR-803", 
    dealerName: "Pacific Rim Trading", 
    company: "Pacific Logistics Hub", 
    contact: "Kenji Sato", 
    email: "kenji@pacificrim.com", 
    phone: "+1 (555) 432-9876",
    assignedExecutive: "Sophia Martinez",
    status: "Active",
    createdDate: "2023-11-05",
    tier: "Platinum Tier",
    location: "San Francisco, CA",
    activeOrders: 48,
    revenueGenerated: "$2.10M",
    fulfillmentRate: "99.6%",
    timeline: [
      { action: "Dispatched Batch Order #SHP-9901", date: "2026-06-26", by: "Jonathan Vance" }
    ]
  },
  { 
    id: "DLR-804", 
    dealerName: "EuroKraft Cargo", 
    company: "EuroKraft GmbH", 
    contact: "Hans Weber", 
    email: "h.weber@eurokraft.de", 
    phone: "+49 30 987654",
    assignedExecutive: "Emily Watson",
    status: "Pending Approval",
    createdDate: "2026-06-10",
    tier: "Silver Tier",
    location: "Frankfurt, Germany",
    activeOrders: 8,
    revenueGenerated: "$120K",
    fulfillmentRate: "92.0%",
    timeline: [
      { action: "Submitted Customs Exemption Form", date: "2026-06-10", by: "Hans Weber" }
    ]
  },
  { 
    id: "DLR-805", 
    dealerName: "Summit Logistics", 
    company: "Summit Partners Inc", 
    contact: "Rachel Adams", 
    email: "rachel@summitlog.com", 
    phone: "+1 (555) 345-6789",
    assignedExecutive: "Jonathan Vance",
    status: "Inactive",
    createdDate: "2023-08-22",
    tier: "Gold Tier",
    location: "Denver, CO",
    activeOrders: 0,
    revenueGenerated: "$450K",
    fulfillmentRate: "89.5%",
    timeline: [
      { action: "Account Marked Inactive (Dormant)", date: "2026-05-01", by: "Ramadhir Singh" }
    ]
  },
];

export const mockShipments = [
  { 
    id: "SHP-9901", 
    supplier: "AeroTech Components",
    dealer: "Apex Distribution Network",
    courier: "Oceanic Express",
    trackingNumber: "TRK-9901-OCEAN",
    dispatchDate: "2026-06-20",
    expectedDelivery: "2026-07-02",
    status: "In Transit", 
    progress: 75,
    origin: "Shanghai Port, CN", 
    destination: "Long Beach, CA, US", 
    items: "1,200 Microchips & Sensors", 
    timeline: [
      { title: "Order Processed", date: "Jun 20, 09:30 AM", completed: true },
      { title: "Customs Cleared", date: "Jun 22, 02:15 PM", completed: true },
      { title: "Departed Port", date: "Jun 24, 06:00 AM", completed: true },
      { title: "Arrived Regional Hub", date: "Jun 29, Estimated", completed: false },
      { title: "Final Delivery", date: "Jul 02, Estimated", completed: false },
    ],
    history: [
      { event: "Shipment in transit via Oceanic vessel v402", time: "Jun 24, 06:00 AM" },
      { event: "Customs export cleared at Shanghai Port", time: "Jun 22, 02:15 PM" },
      { event: "Manifest registered by AeroTech Components", time: "Jun 20, 09:30 AM" }
    ]
  },
  { 
    id: "SHP-9902", 
    supplier: "Nexus Electronics",
    dealer: "Metro Supply Chain",
    courier: "DHL Global Air",
    trackingNumber: "TRK-9902-DHL",
    dispatchDate: "2026-06-25",
    expectedDelivery: "2026-06-28",
    status: "Dispatched", 
    progress: 60,
    origin: "Hamburg Depot, DE", 
    destination: "London Hub, UK", 
    items: "450 Precision Motors", 
    timeline: [
      { title: "Order Processed", date: "Jun 25, 10:00 AM", completed: true },
      { title: "Loaded for Air Transit", date: "Jun 26, 04:30 PM", completed: true },
      { title: "Out for Delivery", date: "Jun 28, Estimated", completed: false },
      { title: "Delivered", date: "Pending Signature", completed: false },
    ],
    history: [
      { event: "Package dispatched from Hamburg Central Air Cargo Hub", time: "Jun 26, 04:30 PM" }
    ]
  },
  { 
    id: "SHP-9903", 
    supplier: "Global Polymer Solutions",
    dealer: "Pacific Rim Trading",
    courier: "FedEx Freight",
    trackingNumber: "TRK-9903-FDX",
    dispatchDate: "2026-06-26",
    expectedDelivery: "2026-07-10",
    status: "Processing", 
    progress: 25,
    origin: "Tokyo Facility, JP", 
    destination: "Seattle Terminal, WA", 
    items: "800 Polymer Sheets", 
    timeline: [
      { title: "Order Processed", date: "Jun 26, 11:00 AM", completed: true },
      { title: "Awaiting Customs Clearance", date: "Jun 27, In Progress", completed: false },
      { title: "Departing Port", date: "Jul 01, Scheduled", completed: false },
    ],
    history: [
      { event: "Order processing initiated by Global Polymer Solutions", time: "Jun 26, 11:00 AM" }
    ]
  },
  { 
    id: "SHP-9904", 
    supplier: "Vanguard Materials Corp",
    dealer: "Summit Logistics",
    courier: "UPS Worldwide",
    trackingNumber: "TRK-9904-UPS",
    dispatchDate: "2026-06-15",
    expectedDelivery: "2026-06-20",
    status: "Delivered", 
    progress: 100,
    origin: "Chicago Warehouse, US", 
    destination: "Denver Depot, CO", 
    items: "300 Industrial Alloys", 
    timeline: [
      { title: "Order Processed", date: "Jun 15, 08:00 AM", completed: true },
      { title: "Dispatched", date: "Jun 16, 10:00 AM", completed: true },
      { title: "Delivered & Signed", date: "Jun 20, 03:45 PM", completed: true },
    ],
    history: [
      { event: "Delivered and signed by R. Adams at Denver Depot", time: "Jun 20, 03:45 PM" }
    ]
  },
  { 
    id: "SHP-9905", 
    supplier: "Apex Logistics Ltd",
    dealer: "EuroKraft Cargo",
    courier: "Maersk Line",
    trackingNumber: "TRK-9905-MRSK",
    dispatchDate: "Pending",
    expectedDelivery: "TBD",
    status: "Pending", 
    progress: 5,
    origin: "Rotterdam Port, NL", 
    destination: "Frankfurt Hub, DE", 
    items: "150 Hydraulic Valves", 
    timeline: [
      { title: "Order Submitted", date: "Jun 27, 01:00 PM", completed: true },
      { title: "Awaiting Dispatch Confirmation", date: "Pending", completed: false }
    ],
    history: [
      { event: "Shipment request created in portal", time: "Jun 27, 01:00 PM" }
    ]
  },
  { 
    id: "SHP-9906", 
    supplier: "Horizon Freight Services",
    dealer: "Apex Distribution Network",
    courier: "DHL Global Air",
    trackingNumber: "TRK-9906-CNCL",
    dispatchDate: "2026-06-18",
    expectedDelivery: "Cancelled",
    status: "Cancelled", 
    progress: 0,
    origin: "Mumbai Air Cargo, IN", 
    destination: "Chicago Terminal, US", 
    items: "600 Circuit Assemblies", 
    timeline: [
      { title: "Order Processed", date: "Jun 18, 09:00 AM", completed: true },
      { title: "Shipment Cancelled", date: "Jun 19, 04:00 PM", completed: false }
    ],
    history: [
      { event: "Shipment cancelled due to supplier inventory discrepancy", time: "Jun 19, 04:00 PM" }
    ]
  }
];

export const mockMarketingCampaigns = [
  { 
    id: "CMP-401", 
    title: "Q3 Global Supplier Expansion", 
    manager: "Sophia Martinez",
    platform: "LinkedIn & Email", 
    budget: "$85,000", 
    leads: "1,420", 
    conversion: "14.2%",
    roi: "+310%", 
    status: "Active",
    startDate: "2026-06-01",
    endDate: "2026-09-30",
    funnel: { impressions: "45,000", clicks: "8,200", leads: "1,420", onboarded: "210" },
    timeline: [
      { action: "Campaign launched on LinkedIn Ads", date: "2026-06-01", by: "Sophia Martinez" },
      { action: "Crossed 1,000 lead milestone", date: "2026-06-20", by: "System Analytics" }
    ]
  },
  { 
    id: "CMP-402", 
    title: "Dealer Loyalty Rewards Incentive", 
    manager: "Jonathan Vance",
    platform: "Direct Portal", 
    budget: "$40,000", 
    leads: "890", 
    conversion: "18.5%",
    roi: "+245%", 
    status: "Active",
    startDate: "2026-05-15",
    endDate: "2026-08-15",
    funnel: { impressions: "28,000", clicks: "4,800", leads: "890", onboarded: "165" },
    timeline: [
      { action: "Partner portal banner activated", date: "2026-05-15", by: "Jonathan Vance" }
    ]
  },
  { 
    id: "CMP-403", 
    title: "Automated Compliance Webinars", 
    manager: "Emily Watson",
    platform: "Zoom & YouTube", 
    budget: "$15,000", 
    leads: "620", 
    conversion: "22.0%",
    roi: "+420%", 
    status: "Scheduled",
    startDate: "2026-07-01",
    endDate: "2026-07-15",
    funnel: { impressions: "12,000", clicks: "2,100", leads: "620", onboarded: "135" },
    timeline: [
      { action: "Webinar landing page published", date: "2026-06-25", by: "Emily Watson" }
    ]
  },
  { 
    id: "CMP-404", 
    title: "Trade Show Networking Summit", 
    manager: "Ramadhir Singh",
    platform: "Event & In-Person", 
    budget: "$120,000", 
    leads: "2,100", 
    conversion: "11.8%",
    roi: "+190%", 
    status: "Completed",
    startDate: "2026-04-10",
    endDate: "2026-04-14",
    funnel: { impressions: "60,000", clicks: "12,000", leads: "2,100", onboarded: "248" },
    timeline: [
      { action: "Summit keynote completed", date: "2026-04-14", by: "Ramadhir Singh" }
    ]
  },
];

export const mockReports = [
  { id: "REP-001", name: "Q2 Supplier Compliance & Audit Summary", category: "Compliance", format: "PDF", size: "4.2 MB", date: "2026-06-25" },
  { id: "REP-002", name: "Monthly Dealer Fulfillment Performance", category: "Logistics", format: "XLSX", size: "8.7 MB", date: "2026-06-20" },
  { id: "REP-003", name: "Global Freight Expenditure Breakdown", category: "Financial", format: "XLSX", size: "12.4 MB", date: "2026-06-15" },
  { id: "REP-004", name: "Third Party Risk Evaluation Dashboard", category: "Risk Mgmt", format: "PDF", size: "3.1 MB", date: "2026-06-10" },
];

export const mockNotifications = [
  { id: 1, type: "shipment", title: "Shipment SHP-9902 update", message: "Out for delivery in London Hub, UK. ETA today 5:00 PM.", time: "10 mins ago", read: false },
  { id: 2, type: "approval", title: "New Supplier Application", message: "Nexus Electronics submitted GST verification documents.", time: "1 hour ago", read: false },
  { id: 3, type: "system", title: "Monthly Audit System Notice", message: "Automated compliance scan complete. 0 critical flags detected.", time: "3 hours ago", read: true },
  { id: 4, type: "marketing", title: "Campaign Goal Reached", message: "Q3 Global Supplier Expansion crossed 1,400 high-intent leads.", time: "5 hours ago", read: true },
];

export const mockUsers = [
  { 
    id: "USR-01", 
    name: "Ramadhir Singh", 
    email: "ramadhir.singh@tpms.enterprise.io", 
    role: "Super Administrator", 
    department: "Executive Office", 
    status: "Active", 
    createdDate: "2023-05-10",
    avatar: "RS",
    phone: "+1 (555) 019-2834",
    loginHistory: [
      { device: "Chrome on Windows 11 (Current)", ip: "192.168.1.45", location: "Chicago, US", time: "Just now" },
      { device: "Safari on iOS 17 (iPhone 15)", ip: "172.56.21.9", location: "Chicago, US", time: "Yesterday at 04:20 PM" }
    ]
  },
  { 
    id: "USR-02", 
    name: "Sophia Martinez", 
    email: "sophia.m@tpms.enterprise.io", 
    role: "Procurement Lead", 
    department: "Global Sourcing", 
    status: "Active", 
    createdDate: "2023-08-15",
    avatar: "SM",
    phone: "+1 (555) 341-9981",
    loginHistory: [
      { device: "Firefox on macOS Sonoma", ip: "192.168.1.88", location: "New York, US", time: "2 hours ago" }
    ]
  },
  { 
    id: "USR-03", 
    name: "Jonathan Vance", 
    email: "j.vance@tpms.enterprise.io", 
    role: "Logistics Manager", 
    department: "Supply Chain", 
    status: "Active", 
    createdDate: "2024-01-20",
    avatar: "JV",
    phone: "+1 (555) 872-4410",
    loginHistory: [
      { device: "Edge on Windows 10", ip: "10.0.4.12", location: "Denver, US", time: "3 hours ago" }
    ]
  },
  { 
    id: "USR-04", 
    name: "Emily Watson", 
    email: "emily.w@tpms.enterprise.io", 
    role: "Compliance Specialist", 
    department: "Legal & Risk", 
    status: "Pending Invite", 
    createdDate: "2026-06-22",
    avatar: "EW",
    phone: "+49 30 112233",
    loginHistory: []
  },
];

export const mockActivities = [
  { id: 1, user: "Sophia Martinez", action: "Approved new supplier agreement for AeroTech Components", time: "25 mins ago", icon: "CheckCircle2" },
  { id: 2, user: "Jonathan Vance", action: "Dispatched batch shipment SHP-9901 via Oceanic Express", time: "2 hours ago", icon: "Truck" },
  { id: 3, user: "System Security", action: "Updated 2FA security compliance policy for all Admin accounts", time: "4 hours ago", icon: "ShieldCheck" },
  { id: 4, user: "Ramadhir Singh", action: "Exported Q2 Financial Risk Breakdown report to XLSX", time: "6 hours ago", icon: "FileText" },
];

export const mockCalendarEvents = [
  { id: 1, title: "Q3 Supplier Audit Sync", time: "10:00 AM", type: "audit", date: "2026-06-27" },
  { id: 2, title: "Dealer Summit Keynote Prep", time: "02:30 PM", type: "meeting", date: "2026-06-27" },
  { id: 3, title: "Logistics ETA Verification", time: "04:15 PM", type: "review", date: "2026-06-28" },
];

export const mockRecentRequests = [
  { id: "REQ-401", company: "Titanium Metal Works", type: "GST Verification", requestedBy: "Elena Rostova", status: "Pending Action", priority: "High" },
  { id: "REQ-402", company: "Pacific Logistics Hub", type: "Tier Upgrade (Gold -> Platinum)", requestedBy: "Kenji Sato", status: "In Review", priority: "Medium" },
  { id: "REQ-403", company: "EuroKraft Cargo Services", type: "Customs Exemption Form", requestedBy: "Hans Weber", status: "Pending Action", priority: "Low" },
];

