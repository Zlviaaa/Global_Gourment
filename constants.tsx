
import { Country } from './types';

export const COUNTRIES: Country[] = [
  {
    id: 'id',
    name: 'Indonesia',
    flag: '🇮🇩',
    cuisine: 'Rendang & Nasi Goreng',
    description: 'Rich spices and traditional recipes from the archipelago.',
    color: 'from-red-500 to-orange-600',
    image: 'https://images.unsplash.com/photo-1544070078-a212eaa27b45?q=80&w=800&auto=format&fit=crop',
    decorations: {
      bg: 'bg-red-950/20',
      accent: 'border-red-500/50',
      pattern: 'pattern-batik',
      musicTheme: 'Gamelan Fusion'
    }
  },
  {
    id: 'jp',
    name: 'Japan',
    flag: '🇯🇵',
    cuisine: 'Sushi & Ramen',
    description: 'Precision, freshness, and the art of seasonal ingredients.',
    color: 'from-slate-100 to-red-200',
    image: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?q=80&w=800&auto=format&fit=crop',
    decorations: {
      bg: 'bg-rose-950/20',
      accent: 'border-rose-400/50',
      pattern: 'pattern-zen',
      musicTheme: 'Lo-Fi Koto Beats'
    }
  },
  {
    id: 'it',
    name: 'Italy',
    flag: '🇮🇹',
    cuisine: 'Pasta & Neapolitan Pizza',
    description: 'Simple ingredients brought to life with passion and history.',
    color: 'from-green-500 to-red-500',
    image: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?q=80&w=800&auto=format&fit=crop',
    decorations: {
      bg: 'bg-emerald-950/20',
      accent: 'border-emerald-500/50',
      pattern: 'pattern-tuscany',
      musicTheme: 'Mandolin Serenade'
    }
  },
  {
    id: 'mx',
    name: 'Mexico',
    flag: '🇲🇽',
    cuisine: 'Tacos & Mole',
    description: 'Vibrant colors and bold flavors that dance on the palate.',
    color: 'from-green-600 to-red-600',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
    decorations: {
      bg: 'bg-amber-950/20',
      accent: 'border-amber-500/50',
      pattern: 'pattern-aztec',
      musicTheme: 'Mariachi Modern'
    }
  },
  {
    id: 'fr',
    name: 'France',
    flag: '🇫🇷',
    cuisine: 'Patisserie & Fine Dining',
    description: 'Elegant techniques and the foundation of modern gastronomy.',
    color: 'from-blue-600 to-red-600',
    image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?q=80&w=800&auto=format&fit=crop',
    decorations: {
      bg: 'bg-blue-950/20',
      accent: 'border-blue-500/50',
      pattern: 'pattern-fleur',
      musicTheme: 'Accordion Jazz'
    }
  }
];

export const AVATAR_OPTIONS = {
  hairStyles: ['Short Buzz', 'Messy Bun', 'Toque Blanche', 'Stylish Bob', 'Fade', 'Chef Hat'],
  hairColors: ['#000000', '#4A3728', '#C0C0C0', '#D4AF37', '#FF4500', '#FFB6C1'],
  outfits: ['Executive Chef Coat', 'Classic Apron', 'Modern Black T-Shirt', 'Street Style Hoodie', 'Striped Uniform'],
  accessories: ['None', 'Glasses', 'Gold Watch', 'Headphones', 'Tattoo Sleeve', 'Kitchen Towel']
};
