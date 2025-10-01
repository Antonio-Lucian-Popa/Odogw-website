import { Product, Stats } from '../types';

export const stats: Stats = {
  ordersDelivered: 6759,
  ordersPlaced: 6653,
};

export const products: Product[] = [
  {
    id: 1,
    name: '100% Natural Herbal',
    description: 'Medicinal and Natural',
    category: 'Natural',
    price: '$29.99',
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['100% Natural Ingredients', 'No Artificial Flavors', 'Health Benefits', 'Traditional Recipe']
  },
  {
    id: 2,
    name: 'Refreshing',
    description: 'For the Odogwus',
    category: 'Classic',
    price: '$24.99',
    image: 'https://images.pexels.com/photos/1170599/pexels-photo-1170599.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Crisp Taste', 'Perfect Blend', 'Premium Quality', 'Signature Recipe']
  },
  {
    id: 3,
    name: 'Odogwu Hammer',
    description: 'Energy Drink',
    category: 'Energy',
    price: '$34.99',
    image: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['High Energy', 'Bold Flavor', 'Instant Boost', 'Long Lasting']
  },
  {
    id: 4,
    name: 'Odogwu Bitters',
    description: 'For 18 and Above!',
    category: 'Premium',
    price: '$39.99',
    image: 'https://images.pexels.com/photos/274222/pexels-photo-274222.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Premium Blend', 'Rich Flavor', 'Aged to Perfection', 'Exclusive Formula']
  },
  {
    id: 5,
    name: 'Classic Blend',
    description: 'Traditional Recipe',
    category: 'Classic',
    price: '$27.99',
    image: 'https://images.pexels.com/photos/602750/pexels-photo-602750.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Time-Tested', 'Smooth Taste', 'Original Recipe', 'Balanced Flavor']
  },
  {
    id: 6,
    name: 'Herbal Fusion',
    description: 'Natural Wellness',
    category: 'Natural',
    price: '$32.99',
    image: 'https://images.pexels.com/photos/1233319/pexels-photo-1233319.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Organic Herbs', 'Wellness Boost', 'Pure Ingredients', 'Health Focus']
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Chukwuemeka Okafor',
    role: 'Business Owner',
    content: 'Odogwu Bitters has been a game-changer for my wellness routine. The natural ingredients make all the difference!',
    rating: 5
  },
  {
    id: 2,
    name: 'Ngozi Adeyemi',
    role: 'Restaurant Manager',
    content: 'We serve Odogwu products exclusively. Our customers love the authentic taste and premium quality.',
    rating: 5
  },
  {
    id: 3,
    name: 'Ibrahim Musa',
    role: 'Distributor',
    content: 'The best herbal alcoholic brand in the market. Reliable quality and excellent customer service.',
    rating: 5
  }
];
