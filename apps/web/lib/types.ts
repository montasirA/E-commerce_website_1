export type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  price: number;
  previousPrice?: number;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  stock: number;
  images: string[];
  description: string;
  details: string[];
};

export type EditorialStory = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
};

export type JournalArticle = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
};

