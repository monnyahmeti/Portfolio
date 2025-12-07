export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  deliverables: string[];
  timeline: string;
  price: string;
  upsell: string;
  isPopular?: boolean;
}

export enum ServiceCategory {
  ECOMMERCE = "E-Commerce",
  WEB_DEV = "Web Development",
  UI_UX = "UI/UX Design",
  CONSULTING = "Consulting & Fixes",
  SEO_MARKETING = "SEO & Marketing",
  BRANDING = "Branding & Identity"
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  metrics?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}