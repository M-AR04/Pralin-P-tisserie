export type Category = {
  id: string;
  name: string;
};

export type Product = {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  description: string;
  ingredients: string[];
  img: string;
};

export const categories: Category[] = [
  { id: 'all', name: 'All' },
  { id: 'pastries', name: 'Pastries' },
  { id: 'coffee', name: 'Coffee' },
  { id: 'breakfast', name: 'Breakfast' },
  { id: 'specials', name: 'Seasonal Specials' },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Signature Praliné Chocolate',
    categoryId: 'pastries',
    price: 8.50,
    description: 'A decadent blend of rich cocoa and toasted hazelnuts enveloped in a dark chocolate shell.',
    ingredients: ['Valrhona Chocolate', 'Hazelnuts', 'Butter', 'Cream'],
    img: '/images/pastry_1.png'
  },
  {
    id: 'p2',
    name: 'Seasonal Fruit Tart',
    categoryId: 'specials',
    price: 7.00,
    description: 'Crisp buttery crust filled with vanilla cream and fresh seasonal berries.',
    ingredients: ['Flour', 'Butter', 'Vanilla Beans', 'Mixed Berries'],
    img: '/images/pastry_2.png'
  },
  {
    id: 'c1',
    name: 'Café au Lait',
    categoryId: 'coffee',
    price: 4.50,
    description: 'Freshly brewed espresso with steamed milk, showcasing perfect latte art.',
    ingredients: ['Espresso', 'Steamed Milk'],
    img: '/images/pastry_3.png'
  },
  {
    id: 'b1',
    name: 'Classic Butter Croissant',
    categoryId: 'breakfast',
    price: 3.50,
    description: 'Flaky, buttery, and baked fresh every morning.',
    ingredients: ['Flour', 'Premium Butter', 'Yeast'],
    img: '/images/pastry_3.png'
  }
];
