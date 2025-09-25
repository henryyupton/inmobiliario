export interface Property {
  id: string;
  title: string;
  type: 'Venta' | 'Renta';
  price: number;
  location: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number; // in square meters
  images: string;
  description: string;
  mainImage: string;
  featured?: boolean;
  apartmentFeatures: string;
  buildingFeatures: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BlogPost {
    id: string;
    title: string;
    author: string;
    date: string;
    excerpt: string;
    imageUrl: string;
    content: string;
    published?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Testimonial {
    quote: string;
    author: string;
    location: string;
}

export interface SiteSettings {
  id?: number;
  logoUrl?: string;
  primaryColor?: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  tiktokUrl?: string;
  updatedAt?: string;
  // Campos de la Fase 4
  navItemsVisibility?: string;
  homeTitle?: string;
  homeSubtitle?: string;
  homeBackgroundUrl?: string;
  aboutMission?: string;
  aboutVision?: string;
  aboutHistory?: string;
  contactWebhookUrl?: string;
  aboutHeaderImageUrl?: string;
  aboutHistoryImageUrl?: string;
  homeMainImageUrl?: string;
  homeWelcomeText?: string;
  homeFeatures?: string;
  homeCallToAction?: string;
  // Campos de formulario de contacto
  contactFormFields?: string;
  contactFormTitle?: string;
  contactFormSubtitle?: string;
  contactFormSuccessMessage?: string;
  contactFormErrorMessage?: string;
  // Campos de personalización de estilos
  secondaryColor?: string;
  fontFamily?: string;
  fontSize?: string;
  buttonRadius?: string;
  animationSpeed?: string;
}

export interface PrivacyPolicy {
  content: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}