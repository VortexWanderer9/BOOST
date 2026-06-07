export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Flavor {
  id: string;
  name: string;
  description: string;
  color: string;
  accentColor: string;
  gradient: string;
}

export interface Benefit {
  title: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  profession: string;
  avatar: string;
  rating: number;
  review: string;
}

export interface LifestyleItem {
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
