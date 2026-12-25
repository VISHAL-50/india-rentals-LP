/* =============================================================
   India Rentalz — Dynamic / Repeatable Data
   Only list-based, card-based, or repeating data lives here.
   One-off headings, descriptions, and static copy are in index.html.
   ============================================================= */

const SITE = {

  /* ---------- Brand contact (rendered as links in footer) ---------- */
  brand: {
    phone: "+91 97380 30303",
    email: "info@indiarentalz.com",
  },

  /* ---------- Trust / stats bar (5 items) ---------- */
  // trustBar: [
  //   { value: "25,000+",  label: "Devices Available", icon: "boxes" },
  //   { value: "PAN India", label: "Delivery",         icon: "truck" },
  //   { value: "Flexible", label: "Rental Terms",      icon: "calendar-clock" },
  //   { value: "24x7",     label: "Support",           icon: "headset" },
  //   { value: "12+",      label: "Service Locations", icon: "map-pin" },
  // ],

  /* ---------- Lead-capture form fields ---------- */
  form: {
    fields: [
      { name: "name", label: "Name", type: "text", placeholder: "Your full name", required: true },
      { name: "company", label: "Company Name", type: "text", placeholder: "Company name", required: true },
      { name: "email", label: "Business Email", type: "email", placeholder: "you@company.com", required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", placeholder: "+91 00000 00000", required: true },
      {
        name: "requirement", label: "Requirement", type: "select", required: true,
        options: [
          "Laptops",
          "MacBooks",
          "AI Workstations",
          "Gaming PCs & Workstations",
          "Servers",
          "Office IT Equipment",
          "Mixed / Multiple",
        ],
      },
      { name: "devices", label: "Number of Devices Required", type: "number", placeholder: "e.g. 25", required: true },
      { name: "city", label: "City / Location", type: "text", placeholder: "City or location", required: true },
    ],
    successMessage: "Thank you! Your request has been received. Our rental expert will reach out within 24 hours.",
  },

  /* ---------- Hero — small repeating lists only ---------- */
  heroUseCases: [
    "Remote",
    "Events & Projects",
    "BPOs",
    "Offshore",
    "Enterprise Operations",
  ],
  heroValueProps: [
    "Free up cash flow",
    "Deploy faster",
    "Scale without ownership burden",
  ],

  /* ---------- Section 2 — Problem list ---------- */
  problemList: [
    {
      text: "Large upfront investment",
      svg: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>'
    },
    {
      text: "Working capital blocked in depreciating devices",
      svg: '<path d="M3 7l6 6 4-4 8 8"/><path d="M21 11v6h-6"/>'
    },
    {
      text: "Long procurement timelines",
      svg: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
    },
    {
      text: "Maintenance and repair responsibility",
      svg: '<path d="M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940z"/>'
    },
    {
      text: "Upgrade pressure as technology changes",
      svg: '<path d="M12 16V8M8.500 11.500L12 8l3.500 3.500"/><circle cx="12" cy="12" r="9"/>'
    },
    {
      text: "Extra costs for replacement and downtime",
      svg: '<path d="M20 11a8 8 0 0 0-14.500-4L3 9.500M3 4v5.500h5.500M4 13a8 8 0 0 0 14.500 4l2.500-2.500M21 20v-5.500h-5.500"/>'
    },
    {
      text: "Asset tracking challenges across teams and locations",
      svg: '<path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'
    },
    {
      text: "Repeated buying every time the team expands",
      svg: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M19 8v6M16 11h6"/>'
    },
  ],

  /* ---------- Section 3 — Solution checklist ---------- */
  solutionList: [
    { text: "Rent only what you need",
      svg: '<rect x="4" y="5" width="16" height="10.500" rx="1.500"/><path d="M2 19h20"/>' },
    { text: "Deploy devices quickly across India",
      svg: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="6.500" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/>' },
    { text: "Scale up or down based on business requirements",
      svg: '<path d="M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4"/>' },
    { text: "Avoid large upfront investments",
      svg: '<path d="M4 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/><path d="M20 11h-4a2 2 0 0 0 0 4h4"/>' },
    { text: "Reduce maintenance and replacement headaches",
      svg: '<path d="M12 3l8 3v5.500c0 4.700-3.300 8-8 9.500-4.700-1.500-8-4.800-8-9.500V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>' },
    { text: "Upgrade devices when needed",
      svg: '<path d="M12 19V6M6 12l6-6 6 6"/>' },
    { text: "Manage remote and multi-city teams with ease",
      svg: '<path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>' },
    { text: "Keep costs predictable and operationally flexible",
      svg: '<path d="M4 4v16h16"/><path d="M8 15l4-4 3 2 5-6"/>' },
  ],

  /* ---------- Section 4 — Comparison table ---------- */
  comparison: {
    columns: {
      buy: "Buying IT Assets",
      rent: "Renting from India Rentalz",
    },
    rows: [
      { buy: "Heavy upfront capital investment", rent: "No heavy capex" },
      { buy: "Capital stuck in hardware", rent: "Capital stays available for growth" },
      { buy: "Devices lose value over time", rent: "Pay only for usage" },
      { buy: "Long procurement cycles", rent: "Faster deployment" },
      { buy: "Repair and maintenance burden", rent: "Support included" },
      { buy: "Replacement delays", rent: "Replacement support available" },
      { buy: "Difficult to scale quickly", rent: "Add or reduce devices anytime" },
      { buy: "Technology becomes outdated", rent: "Upgrade when required" },
      { buy: "Hard to manage remote assets", rent: "Managed support across locations" },
    ],
  },

  /* ---------- Section 5 — Product cards ---------- */
  products: [
    {
      icon: "laptop",
      image: "assets/equipment/laptops.webp", width: 720, height: 387,
      name: "Laptop Rentals", requirement: "Laptops",
      desc: "For employee onboarding, sales teams, remote teams, project teams, temporary staff, and office setups.",
    },
    {
      icon: "laptop-minimal",
      image: "assets/equipment/macbook.webp", width: 720, height: 436,
      name: "MacBook Rentals", requirement: "MacBooks",
      desc: "For developers, designers, leadership teams, creative agencies, production teams, and UI/UX teams.",
    },
    {
      icon: "cpu",
      image: "assets/equipment/ai-workstation.webp", width: 720, height: 654,
      name: "AI Workstation Rentals", requirement: "AI Workstations",
      desc: "GPU-powered machines for AI, machine learning, data science, research, analytics, and high-performance workloads.",
    },
    {
      icon: "gamepad-2",
      image: "assets/equipment/gaming.webp", width: 679, height: 567,
      name: "Gaming PCs & Workstations",
      desc: "For gaming companies, video editing studios, animation teams, rendering, CAD, simulation, and creative production.",
    },
    {
      icon: "server",
      image: "assets/equipment/server.webp", width: 191, height: 258,
      name: "Server Rentals", requirement: "Servers",
      desc: "For hosting, testing, development, enterprise applications, cloud workloads, and dedicated infrastructure requirements.",
    },
    {
      icon: "printer",
      image: "assets/equipment/office.webp", width: 720, height: 560,
      name: "Office IT Equipment",
      desc: "Monitors, printers, scanners, accessories, and supporting infrastructure for teams, events, offices, and training setups.",
    },
  ],

  /* ---------- Section — Explore from a Wide Range of Products ---------- */
  productRange: [
    { name: "Laptops",
      svg: '<path class="t" d="M9 10h30v21H9z"/><rect x="9" y="10" width="30" height="21" rx="2.500"/><path d="M4 37h40l-2 3H6z"/>' },
    { name: "Desktops",
      svg: '<path class="t" d="M32 8h11v32H32z"/><rect x="4" y="12" width="24" height="18" rx="2"/><path d="M16 30v7M10 38h12"/><rect x="32" y="8" width="11" height="32" rx="2"/><path d="M35.500 14h4M35.500 19h4"/><circle cx="37.500" cy="33" r="1.500"/>' },
    { name: "MacBook / iMac", requirement: "MacBooks",
      svg: '<path class="t" d="M6 28h36v6H6z"/><rect x="6" y="7" width="36" height="27" rx="3"/><path d="M6 28h36M20 34l-1.500 7h11L28 34M15 41h18"/>' },
    { name: "Servers",
      svg: '<path class="t" d="M8 19h32v10H8z"/><rect x="8" y="7" width="32" height="34" rx="3"/><path d="M8 18.500h32M8 29.500h32M24 13h10M24 24h10M24 35h10"/><circle cx="14" cy="13" r="1.300"/><circle cx="14" cy="24" r="1.300"/><circle cx="14" cy="35" r="1.300"/>' },
    { name: "Printers / Scanners",
      svg: '<path class="t" d="M14 28h20v13H14z"/><path d="M14 17V7h20v10M14 34H9a3 3 0 0 1-3-3V20a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-5"/><path d="M14 28h20v13H14zM18.500 33h11M18.500 37h7"/><circle cx="35.500" cy="22.500" r="1.300"/>' },
    { name: "Monitors / Displays",
      svg: '<path class="t" d="M4 9h40v23H4z"/><rect x="4" y="9" width="40" height="23" rx="2.500"/><path d="M24 32v8M15 40h18M10 26l7-7 5 4 8-8"/>' },
    { name: "Video Editing / Gaming", requirement: "Gaming PCs & Workstations",
      svg: '<path class="t" d="M15 15h18c6 0 10 6 10 13s-3 9-6 9-4-5-8-5H19c-4 0-5 5-8 5s-6-2-6-9 4-13 10-13z"/><path d="M15 15h18c6 0 10 6 10 13s-3 9-6 9-4-5-8-5H19c-4 0-5 5-8 5s-6-2-6-9 4-13 10-13zM16 20v7M12.500 23.500h7"/><circle cx="31" cy="26" r="1.300"/><circle cx="35" cy="21.500" r="1.300"/>' },
    { name: "Platinum High End",
      svg: '<path class="t" d="M16 18h16l-8 23z"/><path d="M13 8h22l8 10-19 23L5 18zM5 18h38M13 8l3 10 8 23 8-23 3-10M16 18l8-10 8 10"/>' },
  ],

  /* ---------- Section — Service Packs Tailored to Your Growth ---------- */
  servicePacks: [
    {
      devices: "5 Devices",
      plan: "Micro Plan",
      image: "https://indiarentalz.com/enterprise/MicroPlan.webp",
      desc: "Small teams, new offices, and short-term deployments.",
      features: [
        "Standard support coverage",
        "Monthly usage summary",
        "Device pickup & delivery",
        "Basic technical support through",
        "Limited Remote assistance",
        "Option to extend or swap devices mid-rental",
        "Flexible billing cycle",
        "Fixed Collateral",
      ],
    },
    {
      devices: "25 Devices",
      plan: "Starter Pack",
      image: "https://indiarentalz.com/enterprise/StarterPack.webp",
      desc: "Small-to-medium businesses needing consistent operations",
      features: [
        "Dedicated support executive",
        "Monthly device utilization & performance report (MIS)",
        "Free preventive maintenance",
        "Device health check every quarter",
        "Priority replacement for service calls",
        "Collateral-free (subject to documentation approval)",
        "Periodic rental reconciliation & renewal summary",
        "Optional insurance and device coverage add-ons",
      ],
    },
    {
      devices: "100 Devices",
      plan: "Expansion Pack",
      image: "https://indiarentalz.com/enterprise/ExpansionPack.webp",
      desc: "Companies expanding operations or managing multiple teams/sites.",
      features: [
        "Assigned Account Manager for end-to-end coordination",
        "Detailed monthly MIS report",
        "Including usage, billing, and device health",
        "Free quarterly on/off-site inspection",
        "Preventive maintenance and replacement faulty device",
        "Free upgrade eligibility (subject to usage and approval)",
        "Periodic billing & reconciliation meeting (virtual or on-site)",
        "Collateral-free rental (post-approval)",
        "Scheduled device refresh cycles to ensure consistent performance",
        "Flexible upgrade to higher specifications for evolving business needs",
      ],
    },
    {
      devices: "500+ Devices",
      plan: "Enterprise Pack",
      image: "https://indiarentalz.com/enterprise/EnterprisePack.webp",
      desc: "Companies expanding operations or managing multiple teams/sites.",
      features: [
        "Dedicated relationship & service manager",
        "Monthly & quarterly MIS with department-wise reporting",
        "Scheduled preventive maintenance every quarter",
        "Periodic audit of all devices with health status report",
        "Free upgrade or replacement (conditions apply)",
        "Custom billing cycle, PO-based processing & credit term option",
        "Collateral-free rentals for verified enterprises",
        "On-call or on-site engineer support in selected locations",
        "Comprehensive SLA with performance tracking & credit adjustments",
        "Scheduled device refresh cycles to ensure consistent performance",
        "Flexible upgrade to higher specifications for evolving business needs",
      ],
    },
  ],

  /* ---------- Section 6 — Audience / industry cards ---------- */
  audiences: [
    {
      icon: "rocket",
      image: "./assets/audience-icons/startup-3d-icon.png",
      name: "Startups",
      desc: "Scale from 5 to 50+ team members without spending lakhs on device purchases.",
    },
    {
      icon: "code-2",
      image: "./assets/audience-icons/software-3d-icon.png",
      name: "IT & Software Companies",
      desc: "Onboard developers, engineers, testers, and project teams faster with ready-to-use systems.",
    },
    {
      icon: "globe",
      image: "./assets/audience-icons/remote-3d-icon.png",
      name: "Offshore & Remote Teams",
      desc: "Equip India-based employees across cities without handling procurement and logistics internally.",
    },
    {
      icon: "headset",
      image: "./assets/audience-icons/bpo-3d-icon.png",
      name: "BPOs, KPOs & Staffing Companies",
      desc: "Deploy 50, 100, or 500+ devices for large teams, client projects, and multi-location operations.",
    },
    {
      icon: "presentation",
      image: "./assets/audience-icons/event-3d-icon.png",
      name: "Event & Training Companies",
      desc: "Rent laptops, desktops, displays, and IT infrastructure for conferences, workshops, expos, launches, and activations.",
    },
    {
      icon: "building-2",
      image: "./assets/audience-icons/enterprise-3d-icon.png",
      name: "Enterprises",
      desc: "Manage large-scale deployment, replacement, upgrades, asset tracking, and recovery through one rental partner.",
    },
  ],

  /* ---------- Section 7 — Feature tiles ---------- */
  features: [
    {
      svg: '<rect x="4" y="5" width="16" height="10.500" rx="1.500"/><path d="M2 19h20"/>',
      name: "25,000+ Devices Available",
      desc: "Access a large inventory of laptops, MacBooks, PCs, workstations, servers, and business IT equipment.",
    },
    {
      svg: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="6.500" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/>',
      name: "PAN India Delivery",
      desc: "Deploy devices across metro and non-metro locations for office teams, remote employees, and events.",
    },
    {
      svg: '<path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
      name: "12+ Service Locations",
      desc: "Get faster coordination, delivery, support, and operational coverage across India.",
    },
    {
      svg: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15l2.500 2.500L16 13"/>',
      name: "Flexible Rental Terms",
      desc: "Choose monthly, quarterly, annual, event-based, or project-based rental plans.",
    },
    {
      svg: '<path d="M20 11a8 8 0 0 0-14.500-4L3 9.500M3 4v5.500h5.500M4 13a8 8 0 0 0 14.500 4l2.500-2.500M21 20v-5.500h-5.500"/>',
      name: "Replacement Support",
      desc: "Reduce downtime with repair and replacement assistance whenever required.",
    },
    {
      svg: '<circle cx="10" cy="8" r="4"/><path d="M3 21a7 7 0 0 1 12-5M15 19l2.500 2.500L22 17"/>',
      name: "Dedicated Account Management",
      desc: "Get one point of contact for coordination, billing, support, scaling, and asset movement.",
    },
    {
      svg: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5.500A1.500 1.500 0 0 1 4 17.500zM20 14h-3v5h1.500a1.500 1.500 0 0 0 1.500-1.500zM18 19c0 1.500-2 2.500-4.500 2.500"/>',
      name: "24x7 Technical Support",
      desc: "Keep teams productive with reliable support when your business needs it.",
    },
  ],

  /* ---------- Section 8 — Lifecycle checklist ---------- */
  lifecycleList: [
    "Device selection",
    "Device deployment",
    "Employee allocation",
    "Asset tracking",
    "Remote team device management",
    "Technical support",
    "Repair and replacement",
    "Upgrade cycles",
    "Asset recovery",
    "End-of-rental collection",
  ],

  /* ---------- Section 9 — Final CTA lists ---------- */
  finalPoints: [
    "Rent what your team needs.",
    "Deploy across India.",
    "Scale when your business grows.",
    "Upgrade when technology changes.",
    "Let India Rentalz handle the rest.",
  ],
  finalDevices: [
    "Laptops",
    "MacBooks",
    "Gaming PCs",
    "AI Workstations",
    "Servers",
    "Workstations",
    "Monitors",
    "Printers",
    "Enterprise IT Asset Management",
    "Multi-city deployment",
    "Offshore team support",
  ],
  finalDiscover: [
    "How much capital you can avoid blocking",
    "Best device configuration for your team",
    "Rental pricing based on quantity and duration",
    "Deployment timelines",
    "Support and replacement options",
    "Asset management solutions",
  ],

};

window.SITE = SITE;
