import { TechItem, TechCategory } from './models/tech-item';

export const TECH_ITEMS: TechItem[] = [
  {
    id: 1,
    title: 'Artificial Intelligence',
    description: 'Machine learning and neural networks.',
    imageUrl: 'https://picsum.photos/400/200?1',
    price: 199,
    releaseDate: new Date(2024, 5, 12),
    category: TechCategory.AI,
    tags: ['AI', 'ML', 'Future'],
    author: {
      name: 'OpenAI',
      company: 'Tech Corp'
    }
  },
  {
    id: 2,
    title: 'Angular Framework',
    description: 'Modern frontend framework.',
    imageUrl: 'https://picsum.photos/400/200?2',
    price: 99,
    releaseDate: new Date(2023, 10, 5),
    category: TechCategory.Web,
    tags: ['Angular', 'Frontend'],
    author: {
      name: 'Google',
      company: 'Google'
    }
  },
  {
    id: 3,
    title: 'Cloud Computing',
    description: 'Scalable infrastructure.',
    imageUrl: 'https://picsum.photos/400/200?3',
    price: 149,
    releaseDate: new Date(2022, 3, 20),
    category: TechCategory.Cloud,
    tags: ['Cloud', 'AWS'],
    author: {
      name: 'Amazon',
      company: 'AWS'
    }
  }
];
