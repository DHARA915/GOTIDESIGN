import { Product, Testimonial, CollectionItem, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'All Jewellery', href: '#' },
  { name: 'Gold', href: '#' },
  { name: 'Silver', href: '#' },
  { name: 'Gifting', href: '#' },
  { name: 'About Us', href: '#' },
  { name: 'Contact', href: '#' },
];

export const BESTSELLERS: Product[] = [
  {
    id: 1,
    name: 'Twisted Petal Gold Bracelet',
    price: 79904,
    originalPrice: 99904,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=500',
    colors: ['#D4AF37', '#C0C0C0']
  },
  {
    id: 2,
    name: 'Twisted Petal Gold Bracelet',
    price: 79904,
    originalPrice: 99904,
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=500',
  },
  {
    id: 3,
    name: 'Twisted Petal Gold Bracelet',
    price: 79904,
    originalPrice: 99904,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=500',
    colors: ['#D4AF37', '#E5E4E2']
  }
];

export const RECENTLY_VIEWED: Product[] = [
  {
    id: 4,
    name: 'Twisted Petal Gold Bracelet',
    price: 79904,
    originalPrice: 99904,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba42d523f17?auto=format&fit=crop&q=80&w=500',
  },
  {
    id: 5,
    name: 'Twisted Petal Gold Bracelet',
    price: 79904,
    image: 'https://images.unsplash.com/photo-1603974372039-36f7998460af?auto=format&fit=crop&q=80&w=500',
  },
  {
    id: 6,
    name: 'Twisted Petal Gold Bracelet',
    price: 79904,
    originalPrice: 99904,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=500',
  },
  {
    id: 7,
    name: 'Twisted Petal Gold Bracelet',
    price: 79904,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=500',
  }
];

export const COLLECTIONS: CollectionItem[] = [
  { id: 1, name: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=300' },
  { id: 2, name: 'Earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=300' },
  { id: 3, name: 'Pendants', image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=300' },
  { id: 4, name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=300' },
  { id: 5, name: 'Necklace', image: 'https://images.unsplash.com/photo-1599643477877-531353705645?auto=format&fit=crop&q=80&w=300' },
  { id: 6, name: 'Bangles', image: 'https://images.unsplash.com/photo-1602751584552-8ba42d523f17?auto=format&fit=crop&q=80&w=300' },
  { id: 7, name: 'Accessories', image: 'https://images.unsplash.com/photo-1576158673752-9b265909241b?auto=format&fit=crop&q=80&w=300' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "I recently ordered the 'Golden Radiance Hoops' from Kilangi, and I'm absolutely in love! The craftsmanship is stunning, and the shine is just perfect.",
    author: "Harshad Mehta",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    text: "I recently ordered the 'Golden Radiance Hoops' from Kilangi, and I'm absolutely in love! The craftsmanship is stunning, and the shine is just perfect.",
    author: "Harshad Mehta",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=200" // Product image used as placeholder in OCR
  },
  {
    id: 3,
    text: "I recently ordered the 'Golden Radiance Hoops' from Kilangi, and I'm absolutely in love! The craftsmanship is stunning, and the shine is just perfect.",
    author: "Harshad Mehta",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=200"
  },
    {
    id: 4,
    text: "I recently ordered the 'Golden Radiance Hoops' from Kilangi, and I'm absolutely in love! The craftsmanship is stunning, and the shine is just perfect.",
    author: "Harshad Mehta",
    image: "https://images.unsplash.com/photo-1603974372039-36f7998460af?auto=format&fit=crop&q=80&w=200"
  }
];