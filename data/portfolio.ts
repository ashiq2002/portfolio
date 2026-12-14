export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/portfolio" : "";

export const assetPath = (path: string) => `${BASE_PATH}${path}`;

export const profile = {
  name: "MD. Ashiq Hossain",
  shortName: "Ashiq",
  role: "Flutter App Developer",
  tagline: "Cross-Platform Mobile Engineer • Dart • Real-Time Systems",
  location: "Dhaka, Bangladesh",
  email: "mdashiqhossain6@gmail.com",
  phone: "+880 1768 702444",
  phoneHref: "tel:+8801768702444",
  github: "https://github.com/ashiq2002",
  linkedin: "https://www.linkedin.com/in/md-ashiq-hossain-0583b21ab/",
  resumePath: assetPath("/assets/MyResume.pdf"),
  avatarPath: assetPath("/assets/ashiq.png"),
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "8+", label: "Play Store Apps" },
    { value: "20+", label: "Apps Delivered" },
  ],
};

export interface FlutterAppProject {
  id: string;
  name: string;
  subtitle: string;
  category: "EdTech & Health" | "Real-Time" | "Enterprise & HR" | "Business & CRM";
  company: string;
  platforms: string[];
  stateManagement: string;
  accent: string;
  playStoreUrl?: string;
  iconPath?: string;
  screenshots?: string[];
  summary: string;
  highlights: string[];
  techStack: string[];
}

// Ordered deliberately so HR/HRX apps are evenly mixed across different domains (never clustered together)
export const flutterProjects: FlutterAppProject[] = [
  {
    id: "boipath",
    name: "Boipath - বই পাঠ",
    subtitle: "Digital Reading & Book Platform",
    category: "EdTech & Health",
    company: "Published on Google Play",
    platforms: ["Android", "iOS"],
    stateManagement: "BLoC / Clean Arch",
    accent: "from-sky-500 to-indigo-600",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.setbitzero.boipath",
    iconPath: assetPath("/assets/apps/boipath/icon.png"),
    screenshots: [
      assetPath("/assets/apps/boipath/shot1.png"),
      assetPath("/assets/apps/boipath/shot2.png"),
      assetPath("/assets/apps/boipath/shot3.png"),
    ],
    summary:
      "Feature-rich Bengali & English digital book reading mobile application with curated library discovery, offline reading, and clean typography.",
    highlights: [
      "Optimized reader experience with bookmarking & progress sync",
      "Fast catalog search, categories, and personalized reading shelves",
      "Published and maintained on Google Play Store",
    ],
    techStack: ["Flutter", "Dart", "REST API", "Offline Cache", "Firebase"],
  },
  {
    id: "hrx",
    name: "HRX",
    subtitle: "Smart Workforce & HR Management",
    category: "Enterprise & HR",
    company: "Published on Google Play",
    platforms: ["Android", "iOS"],
    stateManagement: "GetX",
    accent: "from-amber-400 to-orange-500",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.hrx.hrx",
    iconPath: assetPath("/assets/apps/hrx/icon.png"),
    screenshots: [
      assetPath("/assets/apps/hrx/shot1.png"),
      assetPath("/assets/apps/hrx/shot2.png"),
      assetPath("/assets/apps/hrx/shot3.png"),
    ],
    summary:
      "Modern mobile HR management solution streamlining employee attendance, leave requests, approvals, and team directories.",
    highlights: [
      "End-to-end employee self-service, leave, and shift tracking",
      "Real-time approval notifications and manager dashboards",
      "Production release on Google Play Store",
    ],
    techStack: ["Flutter", "Dart", "GetX", "REST API", "Push Notifications"],
  },
  {
    id: "eatonomy",
    name: "Eatonomy",
    subtitle: "Smart Food & Dining Experience",
    category: "Business & CRM",
    company: "Published on Google Play",
    platforms: ["Android", "iOS"],
    stateManagement: "BLoC / GetX",
    accent: "from-orange-500 to-rose-500",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.Eatonomy.eatonomy",
    iconPath: assetPath("/assets/apps/eatonomy/icon.png"),
    screenshots: [
      assetPath("/assets/apps/eatonomy/shot1.png"),
      assetPath("/assets/apps/eatonomy/shot2.png"),
      assetPath("/assets/apps/eatonomy/shot3.png"),
    ],
    summary:
      "Modern food discovery and dining mobile application featuring restaurant browsing, curated menus, and smooth order/booking workflows.",
    highlights: [
      "Intuitive menu exploration, search, and restaurant discovery",
      "Responsive cross-platform UI built with Flutter",
      "Published and live on Google Play Store",
    ],
    techStack: ["Flutter", "Dart", "REST API", "Maps", "Firebase"],
  },
  {
    id: "vitalquest360",
    name: "Vital Quest 360",
    subtitle: "Health, Wellness & Activity Companion",
    category: "EdTech & Health",
    company: "Published on Google Play",
    platforms: ["Android", "iOS"],
    stateManagement: "Riverpod / BLoC",
    accent: "from-emerald-400 to-teal-600",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.vhmc.vitalquest360",
    iconPath: assetPath("/assets/apps/vitalquest360/icon.png"),
    screenshots: [
      assetPath("/assets/apps/vitalquest360/shot1.png"),
      assetPath("/assets/apps/vitalquest360/shot2.png"),
      assetPath("/assets/apps/vitalquest360/shot3.png"),
    ],
    summary:
      "Comprehensive health and wellness mobile platform designed for daily habit tracking, health metrics visualization, and guided user engagement.",
    highlights: [
      "Interactive health & wellness progress charts and goal tracking",
      "Clean, accessible mobile UI with smooth state synchronization",
      "Live production app on Google Play Store",
    ],
    techStack: ["Flutter", "Dart", "REST API", "Charts", "Firebase"],
  },
  {
    id: "atrai",
    name: "Atrai",
    subtitle: "Business Accounting & ERP Mobile Suite",
    category: "Business & CRM",
    company: "Genuine Technology & Research Ltd.",
    platforms: ["Android", "iOS"],
    stateManagement: "GetX",
    accent: "from-cyan-500 to-blue-600",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.dev.androidteam.gtr.atrai",
    iconPath: assetPath("/assets/apps/atrai/icon.png"),
    screenshots: [
      assetPath("/assets/apps/atrai/shot1.png"),
      assetPath("/assets/apps/atrai/shot2.png"),
      assetPath("/assets/apps/atrai/shot3.png"),
    ],
    summary:
      "Enterprise accounting, invoicing, and financial management mobile application built for SMEs to manage sales, expenses, and ledgers on the go.",
    highlights: [
      "Automated invoicing, ledger reports, and financial dashboards",
      "Reactive GetX architecture for fast multi-screen data entry",
      "Published on Google Play Store for active business users",
    ],
    techStack: ["Flutter", "Dart", "GetX", "REST API", "PDF Export"],
  },
  {
    id: "kurd-auction",
    name: "Kurd Auction",
    subtitle: "Real-Time Live Bidding Platform",
    category: "Real-Time",
    company: "Ignition IT Solution",
    platforms: ["Android", "iOS"],
    stateManagement: "BLoC",
    accent: "from-blue-500 to-indigo-500",
    summary:
      "High-concurrency live auction mobile app enabling instant bid updates, countdown timers, and live room synchronization via Pusher.",
    highlights: [
      "Sub-second live bid broadcasting with Pusher channels",
      "Synchronized auction timers & optimistic UI updates",
      "Robust WebSocket reconnection and state recovery",
    ],
    techStack: ["Flutter", "Dart", "Pusher", "BLoC", "REST API"],
  },
  {
    id: "digigo",
    name: "DigiGO",
    subtitle: "Enterprise HR & Workforce Suite",
    category: "Enterprise & HR",
    company: "UpscaleBD",
    platforms: ["Android", "iOS"],
    stateManagement: "GetX",
    accent: "from-sky-500 to-cyan-400",
    playStoreUrl: "https://play.google.com/store/apps/details?id=xyz.sheba.emanager",
    iconPath: assetPath("/assets/apps/digigo/icon.png"),
    screenshots: [
      assetPath("/assets/apps/digigo/shot1.png"),
      assetPath("/assets/apps/digigo/shot2.png"),
      assetPath("/assets/apps/digigo/shot3.png"),
    ],
    summary:
      "Enterprise HR management mobile application built with Flutter and high-speed gRPC communication for seamless employee operations.",
    highlights: [
      "Low-latency data sync using gRPC protocol buffers",
      "Attendance, leave workflows, payroll & employee self-service",
      "Production app published on Google Play Store",
    ],
    techStack: ["Flutter", "Dart", "GetX", "gRPC", "Clean Architecture"],
  },
  {
    id: "shomriddhi",
    name: "Shomriddhi",
    subtitle: "Digital Finance & Agent Platform",
    category: "Business & CRM",
    company: "Published on Google Play",
    platforms: ["Android", "iOS"],
    stateManagement: "BLoC / GetX",
    accent: "from-emerald-500 to-cyan-500",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.Shomridhi.Shomridhi",
    iconPath: assetPath("/assets/apps/shomriddhi/icon.png"),
    screenshots: [
      assetPath("/assets/apps/shomriddhi/shot1.png"),
      assetPath("/assets/apps/shomriddhi/shot2.png"),
      assetPath("/assets/apps/shomriddhi/shot3.png"),
    ],
    summary:
      "Financial empowerment and digital service mobile application enabling streamlined onboarding, transactions, and customer management.",
    highlights: [
      "Secure digital workflows for financial & agent operations",
      "Clean, reliable form validation and state management",
      "Live production app on Google Play Store",
    ],
    techStack: ["Flutter", "Dart", "REST API", "Secure Storage", "Firebase"],
  },
  {
    id: "rawa-shipping",
    name: "Rawa Shipping",
    subtitle: "Logistics & Cargo Tracking",
    category: "Business & CRM",
    company: "Ignition IT Solution",
    platforms: ["Android", "iOS"],
    stateManagement: "GetX",
    accent: "from-violet-500 to-purple-600",
    summary:
      "End-to-end logistics and shipment tracking mobile application powered by gRPC for fast payload delivery and live status updates.",
    highlights: [
      "Efficient gRPC streaming for shipment status & manifests",
      "Driver & customer delivery tracking workflows",
      "Offline-resilient caching for low-network routes",
    ],
    techStack: ["Flutter", "Dart", "gRPC", "Maps & GPS", "REST API"],
  },
  {
    id: "attendx",
    name: "AttendX",
    subtitle: "AI Face Recognition Attendance",
    category: "Enterprise & HR",
    company: "UpscaleBD",
    platforms: ["Android", "iOS"],
    stateManagement: "GetX",
    accent: "from-teal-400 to-emerald-500",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.actionad.actionad",
    iconPath: assetPath("/assets/apps/attendx/icon.png"),
    screenshots: [
      assetPath("/assets/apps/attendx/shot1.png"),
      assetPath("/assets/apps/attendx/shot2.png"),
      assetPath("/assets/apps/attendx/shot3.png"),
    ],
    summary:
      "Smart contactless attendance app powered by on-device face recognition and Supabase backend for accurate, fraud-proof check-ins.",
    highlights: [
      "Real-time camera & face recognition verification pipeline",
      "Supabase auth, storage, and real-time attendance logs",
      "Published and active on Google Play Store",
    ],
    techStack: ["Flutter", "Dart", "Supabase", "Face Recognition", "CameraX"],
  },
  {
    id: "fieldx",
    name: "FieldX",
    subtitle: "Field Force & Sales Automation",
    category: "Business & CRM",
    company: "Market Access Analytics and Consulting",
    platforms: ["Android"],
    stateManagement: "BLoC",
    accent: "from-pink-500 to-rose-500",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.fieldx.fieldx",
    iconPath: assetPath("/assets/apps/fieldx/icon.png"),
    screenshots: [
      assetPath("/assets/apps/fieldx/shot1.png"),
      assetPath("/assets/apps/fieldx/shot2.png"),
      assetPath("/assets/apps/fieldx/shot3.png"),
    ],
    summary:
      "Enterprise field sales automation app built with BLoC pattern for route tracking, order capture, and retail visit reporting.",
    highlights: [
      "Predictable state transitions powered by Flutter BLoC",
      "Geo-tagged store visits & daily sales target dashboards",
      "Published on Google Play alongside AGI CRM & EDOTCO modules",
    ],
    techStack: ["Flutter", "BLoC", "Android SDK", "REST API", "SQLite"],
  },
  {
    id: "ticketing",
    name: "Ticketing",
    subtitle: "Real-Time Support Desk App",
    category: "Real-Time",
    company: "UpscaleBD",
    platforms: ["Android", "iOS"],
    stateManagement: "GetX",
    accent: "from-indigo-500 to-sky-500",
    summary:
      "Real-time ticket management and customer support mobile app with instant agent notifications and live status updates.",
    highlights: [
      "Instant ticket updates & chat-like replies via Pusher",
      "Priority filtering, SLA indicators, and push alerts",
      "Clean, distraction-free mobile workflow for support teams",
    ],
    techStack: ["Flutter", "Dart", "Pusher", "Firebase", "REST API"],
  },
  {
    id: "delix-lms",
    name: "Delix Courier & LMS",
    subtitle: "Parcel Delivery & Online Learning",
    category: "EdTech & Health",
    company: "SpaGreen Creative",
    platforms: ["Android", "iOS"],
    stateManagement: "Flutter / GetX",
    accent: "from-rose-500 to-orange-500",
    summary:
      "Flutter mobile applications for efficient parcel & courier management with real-time tracking (Delix) and interactive online course delivery (LMS).",
    highlights: [
      "Real-time parcel tracking, status updates & delivery workflows in Delix",
      "Course modules, progress tracking & student engagement tools in LMS",
      "Clean, user-friendly Flutter UI built at SpaGreen Creative",
    ],
    techStack: ["Flutter", "Dart", "REST API", "Real-Time Tracking", "Firebase"],
  },
];

export const experiences = [
  {
    company: "UpscaleBD",
    role: "Flutter Developer",
    period: "Jan 2025 – Present",
    location: "South Banasree, Dhaka-1219",
    current: true,
    logoPath: assetPath("/assets/companies/upscalebd.svg"),
    websiteUrl: "https://upscalebd.com/",
    impact:
      "Architecting production Flutter applications with real-time synchronization, gRPC/Pusher communication, and offline-capable biometric attendance systems.",
    tech: ["Flutter", "Dart", "GetX", "gRPC", "Pusher", "Supabase"],
  },
  {
    company: "Market Access Analytics and Consulting",
    role: "Junior Flutter Developer",
    period: "May 2024 – Dec 2024",
    location: "Gulshan, Dhaka",
    current: false,
    logoPath: assetPath("/assets/companies/maac.png"),
    impact:
      "Built enterprise field-force automation, CRM workflows, and real-time operational notification modules using predictable BLoC state management.",
    tech: ["Flutter", "Dart", "BLoC", "REST API", "SQLite"],
  },
  {
    company: "SpaGreen Creative",
    role: "Flutter Developer",
    period: "Feb 2024 – May 2024",
    location: "Mirpur DOHS, Dhaka",
    current: false,
    logoPath: assetPath("/assets/companies/spagreen.png"),
    websiteUrl: "https://spagreen.net/",
    impact:
      "Developed cross-platform courier tracking and interactive e-learning mobile applications focused on responsive UI and smooth delivery workflows.",
    tech: ["Flutter", "Dart", "GetX", "REST API", "Firebase"],
  },
  {
    company: "Genuine Technology & Research Ltd.",
    role: "Flutter Developer",
    period: "Oct 2023 – Jan 2024",
    location: "Sector #4, Uttara, Dhaka",
    current: false,
    logoPath: assetPath("/assets/companies/gtrbd.png"),
    websiteUrl: "https://www.gtrbd.com/index.html",
    impact:
      "Contributed to financial accounting, invoicing, and HR automation mobile suites with modular Flutter architecture and clean state handling.",
    tech: ["Flutter", "Dart", "GetX", "REST API", "PDF Export"],
  },
];
