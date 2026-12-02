export type SectionId =
  | 'hero'
  | 'services'
  | 'showcase'
  | 'solutions'
  | 'how-it-works'
  | 'measurement'
  | 'why-unithix'
  | 'about'
  | 'faq'
  | 'inquiry'
  | 'final'
  // Legacy section IDs for backward compatibility
  | 'goals'
  | 'pricing'
  | 'problem'
  | 'engine'
  | 'timeline'
  | 'network'
  | 'activations'
  | 'creators'
  | 'campus-gtm'
  | 'process'
  | 'brands'
  | 'booking';

export type CampaignType =
  | 'Campus & Youth Marketing'
  | 'Social & Meme Marketing'
  | 'Influencer & Creator Marketing'
  | 'Outdoor & Transit Advertising'
  | 'Experiential & Event Marketing'
  | 'Retail & Product Marketing'
  | 'Digital & Performance Marketing'
  | 'Integrated Campaign'
  // Legacy compatibility values
  | 'Meme Marketing & Social Distribution'
  | 'Outdoor Advertising'
  | 'Transit Advertising'
  | 'Retail & Trade Marketing'
  | 'Other';

export type CampaignObjectiveOption =
  | 'Build Brand Awareness'
  | 'Launch a Product'
  | 'Reach New Audiences'
  | 'Drive Trials & Engagement'
  | 'Brand awareness'
  | 'Product launches'
  | 'Product trials and sampling'
  | 'Regional audience reach'
  | 'Campus penetration'
  | 'On-ground visibility'
  | 'Lead generation and measurable conversions'
  | 'Multi-objective integrated campaign';

export type BudgetRange =
  | 'Under ₹25,000'
  | '₹25,000–₹50,000'
  | '₹50,000–₹1,00,000'
  | '₹1,00,000–₹5,00,000'
  | '₹5,00,000+'
  | 'Need guidance';

export interface CampaignBriefData {
  name: string;
  email: string;
  company: string;
  phone?: string;
  campaignType: CampaignType | string;
  selectedServices?: string[];
  campaignObjective?: CampaignObjectiveOption | string;
  targetCity: string;
  budget: BudgetRange | string;
  timeline: string;
  requirements: string;
  // Backward compatibility fields
  targetRegion?: string;
  brief?: string;
  website?: string;
  targetAudience?: string;
  objectives?: string;
  campaignDates?: string;
  fileName?: string;
  fileData?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

// Backward compatibility interfaces
export interface BrandCategory {
  id: string;
  name: string;
  exampleGoal: string;
  recommendedActivations: string[];
  tactics: string[];
  deliverables: string;
}

export interface NetworkNode {
  id: string;
  title: string;
  role: string;
  description: string;
  responsibilities: string[];
  reachScope: string;
}
