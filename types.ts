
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

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service: string;
  preferred_date?: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  notes: string;
  serviceId?: string;
  serviceName?: string;
}

declare global {
  interface Window {
    Calendly: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}
