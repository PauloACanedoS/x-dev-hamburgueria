
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'burger' | 'appetizer' | 'dessert' | 'beverage';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'preparing' | 'delivered';
  address: string;
  createdAt: string;
  paymentMethod: 'pix';
}

export interface StockItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface NavItem {
  label: string;
  href: string;
}
