export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  price: string;
  image: string;
  features: string[];
}

export interface Stats {
  ordersDelivered: number;
  ordersPlaced: number;
}
