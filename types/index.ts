export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface Partner {
  id: string;
  name: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: "target" | "activity" | "users" | "layers" | "sliders";
}

export interface DomainItem {
  id: string;
  name: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface FAQItemData {
  id: string;
  question: string;
  answer: string;
}

export interface LeadFormData {
  name: string;
  workEmail: string;
  company: string;
  phone: string;
  message: string;
}

export interface LeadFormErrors {
  name?: string;
  workEmail?: string;
  company?: string;
  phone?: string;
  message?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}
