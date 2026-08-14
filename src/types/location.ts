export interface LocationItem {
  slug: string;
  name: string;
  state: string;
  tagline: string;
  heroImage: string;
  description: string;
  keyAreas: string[];
  climateNote: string;
  installationDetails: string;
  contactPhone: string;
  address: string;
  popularServices: string[];
  faqs: { question: string; answer: string }[];
}
