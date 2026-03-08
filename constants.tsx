
import { Product, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Cardápio', href: '#menu' },
  { label: 'Insights', href: '#data' },
  { label: 'Quatro Barras', href: '#location' },
  { label: 'Sobre Nós', href: '#about' },
  { label: 'Contato', href: '#contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'X dev Cheeseburger',
    description: 'Pão artesanal crocante, hambúrguer de 180g (blend especial), queijo cheddar derretido, alface americana, tomates frescos e maionese artesanal da casa.',
    price: 42.00,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    category: 'burger'
  },
  {
    id: '2',
    name: 'Mestre do Anhangava',
    description: 'Uma homenagem ao nosso morro. Dois hambúrgueres de 180g, bacon crocante, cebola caramelizada no mel local de Quatro Barras e queijo prato.',
    price: 58.00,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop',
    category: 'burger'
  },
  {
    id: '3',
    name: 'Cordeiro da Serra',
    description: 'Hambúrguer de cordeiro selecionado, hortelã fresca, queijo boursin e geleia de pimenta defumada.',
    price: 54.00,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop',
    category: 'burger'
  },
  {
    id: '4',
    name: 'Batatas Rústicas X dev',
    description: 'Batatas selecionadas, cortadas à mão e fritas com alecrim e alho confitado. Acompanha maionese de ervas.',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1573082833941-5ee9ec2945dc?q=80&w=800&auto=format&fit=crop',
    category: 'appetizer'
  },
  {
    id: '5',
    name: 'Petit Gâteau de Pinhão',
    description: 'Nossa versão local do clássico: recheio cremoso com pedaços de pinhão da nossa região e sorvete de baunilha.',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop',
    category: 'dessert'
  }
];

import { StockItem } from './types';

export const INITIAL_STOCK: StockItem[] = [
  { id: 's1', name: 'Pão Artesanal', quantity: 150, unit: 'un' },
  { id: 's2', name: 'Blend de Carne (180g)', quantity: 200, unit: 'un' },
  { id: 's3', name: 'Queijo Cheddar', quantity: 10, unit: 'kg' },
  { id: 's4', name: 'Bacon', quantity: 15, unit: 'kg' },
  { id: 's5', name: 'Batata', quantity: 50, unit: 'kg' },
  { id: 's6', name: 'Pinhão', quantity: 20, unit: 'kg' },
];
