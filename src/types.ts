export interface Project {
  image: string;
  title: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // For progress bar/percentage
}

export interface Service {
  title: string;
  icon: string;
  bullets: string[];
}
