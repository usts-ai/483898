export const stats = [
  {
    id: 1,
    label: "Clients actifs",
    value: "512",
    change: "+12%",
    trend: "up" as const,
    color: "#007BFF",
  },
  {
    id: 2,
    label: "Sites deployes",
    value: "487",
    change: "+8%",
    trend: "up" as const,
    color: "#7B1FA2",
  },
  {
    id: 3,
    label: "Automatisations actives",
    value: "1 284",
    change: "+24%",
    trend: "up" as const,
    color: "#40E0D0",
  },
  {
    id: 4,
    label: "Taux de satisfaction",
    value: "96%",
    change: "+3%",
    trend: "up" as const,
    color: "#92FE9D",
  },
];

export const performanceData = [
  { mois: "Jan", visiteurs: 12400, conversions: 320, seo: 72 },
  { mois: "Fev", visiteurs: 15800, conversions: 410, seo: 75 },
  { mois: "Mar", visiteurs: 18200, conversions: 480, seo: 78 },
  { mois: "Avr", visiteurs: 22100, conversions: 590, seo: 81 },
  { mois: "Mai", visiteurs: 26500, conversions: 720, seo: 84 },
  { mois: "Jun", visiteurs: 31200, conversions: 890, seo: 87 },
];

export const seoData = [
  { keyword: "Plombier Paris", position: 3, volume: 2400 },
  { keyword: "Coiffeur Lyon", position: 5, volume: 1800 },
  { keyword: "Restaurant Nice", position: 2, volume: 3200 },
  { keyword: "Garage Toulouse", position: 7, volume: 980 },
  { keyword: "Boulangerie Lille", position: 4, volume: 1500 },
];

export const automations = [
  {
    id: 1,
    title: "Sequence post-closing",
    status: "active" as const,
    progress: 94,
    clients: 128,
    channel: "Email + WhatsApp",
  },
  {
    id: 2,
    title: "Generation de sites web",
    status: "active" as const,
    progress: 87,
    clients: 487,
    channel: "Next.js / Vercel",
  },
  {
    id: 3,
    title: "Google Business Profile",
    status: "active" as const,
    progress: 91,
    clients: 412,
    channel: "API Google",
  },
  {
    id: 4,
    title: "Optimisation SEO hebdo",
    status: "active" as const,
    progress: 78,
    clients: 356,
    channel: "Articles + maillage",
  },
  {
    id: 5,
    title: "Rapports automatiques",
    status: "active" as const,
    progress: 100,
    clients: 512,
    channel: "Email Brevo",
  },
  {
    id: 6,
    title: "Gestion des avis clients",
    status: "pending" as const,
    progress: 62,
    clients: 289,
    channel: "Google Reviews",
  },
];

export const recentDeployments = [
  {
    id: 1,
    client: "Boulangerie Martin",
    ville: "Bordeaux",
    status: "En ligne",
    date: "24 Mai 2026",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
    score: 98,
  },
  {
    id: 2,
    client: "Garage Dupont",
    ville: "Nantes",
    status: "En ligne",
    date: "23 Mai 2026",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop",
    score: 95,
  },
  {
    id: 3,
    client: "Salon Coiffure Eligibility",
    ville: "Marseille",
    status: "Deploiement",
    date: "22 Mai 2026",
    image: "https://images.unsplash.com/photo-1560066984-138d9834a973?w=400&h=300&fit=crop",
    score: 92,
  },
  {
    id: 4,
    client: "Cabinet Comptable Rousseau",
    ville: "Lille",
    status: "En ligne",
    date: "21 Mai 2026",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
    score: 97,
  },
];

export const communicationSequences = [
  {
    id: 1,
    name: "Bienvenue post-signature",
    sent: 1240,
    opened: 89,
    channel: "Email",
    status: "Actif",
  },
  {
    id: 2,
    name: "Suivi deploiement site",
    sent: 980,
    opened: 76,
    channel: "WhatsApp",
    status: "Actif",
  },
  {
    id: 3,
    name: "Rapport hebdomadaire SEO",
    sent: 2048,
    opened: 82,
    channel: "Email",
    status: "Actif",
  },
  {
    id: 4,
    name: "Demande avis Google",
    sent: 756,
    opened: 68,
    channel: "WhatsApp",
    status: "Actif",
  },
];

export const navItems = [
  { id: "overview", label: "Vue d ensemble", icon: "dashboard" },
  { id: "sites", label: "Sites web", icon: "globe" },
  { id: "seo", label: "SEO", icon: "chart" },
  { id: "automations", label: "Automatisations", icon: "bolt" },
  { id: "communications", label: "Communications", icon: "mail" },
  { id: "reports", label: "Rapports", icon: "doc" },
];
