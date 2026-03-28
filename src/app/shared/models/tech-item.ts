export enum TechCategory {
  AI = 'AI',
  Web = 'Web',
  Mobile = 'Mobile',
  Cloud = 'Cloud'
}

export interface TechAuthor {
  name: string;
  company: string;
}

export interface TechItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  releaseDate: Date;
  category: TechCategory;
  tags: string[];
  author: TechAuthor;
}
