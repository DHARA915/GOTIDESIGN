export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  colors?: string[];
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  image: string;
}

export interface CollectionItem {
  id: number;
  name: string;
  image: string;
}

export interface NavLink {
  name: string;
  href: string;
}