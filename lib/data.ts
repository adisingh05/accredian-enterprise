import type {
  NavLink,
  StatItem,
  Partner,
  FeatureItem,
  DomainItem,
  Testimonial,
  FAQItemData,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Programs", href: "#value-props" },
  { label: "Specializations", href: "#specializations" },
  { label: "Stories", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const STATS: StatItem[] = [
  { id: "learners", value: 40000, suffix: "+", label: "Professionals upskilled" },
  { id: "partners", value: 120, suffix: "+", label: "Enterprise partners" },
  { id: "completion", value: 94, suffix: "%", label: "Cohort completion rate" },
  { id: "mentors", value: 500, suffix: "+", label: "Practitioner mentors" },
];

export const PARTNERS: Partner[] = [
  { id: "iit-d", name: "IIT Delhi" },
  { id: "iit-r", name: "IIT Roorkee" },
  { id: "iim-i", name: "IIM Indore" },
  { id: "iim-k", name: "IIM Kozhikode" },
  { id: "uoh", name: "University of Hyderabad" },
  { id: "isb", name: "ISB" },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "curriculum",
    title: "Co-designed curriculum",
    description:
      "Programs built with academic partners and refined for real-world application, not generic slide decks.",
    icon: "target",
  },
  {
    id: "analytics",
    title: "Real-time cohort analytics",
    description:
      "Track engagement, progress, and ROI on a live dashboard your L&D team actually uses.",
    icon: "activity",
  },
  {
    id: "mentors",
    title: "1:1 practitioner mentorship",
    description:
      "Live sessions with working professionals across AI, data, product, and leadership disciplines.",
    icon: "users",
  },
  {
    id: "cohorts",
    title: "Structured, accountable cohorts",
    description:
      "Peer groups with fixed timelines and checkpoints, built to keep completion rates high.",
    icon: "layers",
  },
  {
    id: "customization",
    title: "Tailored to your skill gaps",
    description:
      "Every track is scoped to your team's function, seniority, and business context before it ships.",
    icon: "sliders",
  },
];

export const DOMAINS: DomainItem[] = [
  { id: "leadership", name: "Leadership Development" },
  { id: "tech-data", name: "Tech & Data" },
  { id: "fintech", name: "Fintech" },
  { id: "digital-business", name: "Digital Business" },
  { id: "product", name: "Product Innovation" },
  { id: "operations", name: "Operations Management" },
  { id: "genai", name: "Generative AI" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The cohort structure meant our managers actually finished the program, not just started it. Completion was never a question we had to chase.",
    name: "Priya Nair",
    role: "Head of L&D",
    company: "Northbridge Financial",
  },
  {
    id: "t2",
    quote:
      "We needed a GenAI upskilling track that spoke to engineers, not marketers. The customization made the difference.",
    name: "Arjun Mehta",
    role: "VP Engineering",
    company: "Solvento Systems",
  },
  {
    id: "t3",
    quote:
      "Live dashboards let us report ROI to leadership every quarter instead of guessing at year end.",
    name: "Kavita Rao",
    role: "Chief People Officer",
    company: "Lumen Retail Group",
  },
];

export const FAQS: FAQItemData[] = [
  {
    id: "f1",
    question: "What types of corporate training programs does Accredian Enterprise offer?",
    answer:
      "Programs span Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI, each co-designed with academic partners and customized to your organization.",
  },
  {
    id: "f2",
    question: "How are programs customized for our organization?",
    answer:
      "We start with a skills-gap assessment against your team's function and seniority, then scope curriculum, pacing, and mentor matching before the cohort is scheduled.",
  },
  {
    id: "f3",
    question: "How is progress tracked during a cohort?",
    answer:
      "L&D teams get a live dashboard covering attendance, assignment completion, and engagement, updated in real time rather than in a post-program report.",
  },
  {
    id: "f4",
    question: "What is the typical cohort size and duration?",
    answer:
      "Cohorts are kept small enough for 1:1 mentor attention, with durations typically ranging from 8 to 16 weeks depending on the track.",
  },
];
