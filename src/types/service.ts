export interface ServiceFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceSpec {
  label: string;
  value: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  heroImage: string;
  image: string;
  features: ServiceFeature[];
  applications: string[];
  specifications: ServiceSpec[];
  faqs: { question: string; answer: string }[];
  benefits: string[];
  materials: string[];
}
