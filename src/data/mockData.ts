// Mock data for the application

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  preparationTime: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'placed' | 'paid' | 'accepted' | 'preparing' | 'ready' | 'collected';
  createdAt: Date;
  userId: string;
  userName: string;
  paymentMethod: 'wallet' | 'qr' | 'credit';
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit' | 'refund';
  amount: number;
  description: string;
  date: Date;
  orderId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'vendor' | 'kitchen' | 'admin';
  walletBalance: number;
  creditLimit: number;
  creditUsed: number;
}

export const categories = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'breakfast', name: 'Breakfast', icon: '🍳' },
  { id: 'lunch', name: 'Lunch', icon: '🍛' },
  { id: 'snacks', name: 'Snacks', icon: '🍿' },
  { id: 'beverages', name: 'Beverages', icon: '☕' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
];

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Breakfast',
    description: 'Eggs, toast, bacon, and hash browns',
    price: 450,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400',
    available: true,
    preparationTime: 15,
  },
  {
    id: '2',
    name: 'Pancake Stack',
    description: 'Fluffy pancakes with maple syrup and butter',
    price: 350,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
    available: true,
    preparationTime: 10,
  },
  {
    id: '3',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice with tender chicken',
    price: 280,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
    available: true,
    preparationTime: 20,
  },
  {
    id: '4',
    name: 'Veggie Burger',
    description: 'Plant-based patty with fresh vegetables',
    price: 320,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400',
    available: true,
    preparationTime: 12,
  },
  {
    id: '5',
    name: 'Grilled Chicken Wrap',
    description: 'Grilled chicken with veggies in a tortilla',
    price: 250,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400',
    available: true,
    preparationTime: 10,
  },
  {
    id: '6',
    name: 'French Fries',
    description: 'Crispy golden fries with seasoning',
    price: 150,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
    available: true,
    preparationTime: 8,
  },
  {
    id: '7',
    name: 'Samosa',
    description: 'Crispy pastry filled with spiced potatoes',
    price: 50,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    available: true,
    preparationTime: 5,
  },
  {
    id: '8',
    name: 'Cappuccino',
    description: 'Rich espresso with steamed milk foam',
    price: 180,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    available: true,
    preparationTime: 5,
  },
  {
    id: '9',
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 120,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400',
    available: true,
    preparationTime: 3,
  },
  {
    id: '10',
    name: 'Chocolate Brownie',
    description: 'Rich chocolate brownie with walnuts',
    price: 200,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400',
    available: true,
    preparationTime: 5,
  },
  {
    id: '11',
    name: 'Ice Cream Sundae',
    description: 'Vanilla ice cream with chocolate sauce',
    price: 250,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    available: true,
    preparationTime: 5,
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    items: [
      { ...menuItems[2], quantity: 1 },
      { ...menuItems[7], quantity: 2 },
    ],
    total: 640,
    status: 'preparing',
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
    userId: 'U001',
    userName: 'Ahmed Hassan',
    paymentMethod: 'wallet',
  },
  {
    id: 'ORD002',
    items: [
      { ...menuItems[3], quantity: 1 },
      { ...menuItems[5], quantity: 1 },
    ],
    total: 470,
    status: 'paid',
    createdAt: new Date(Date.now() - 1000 * 60 * 2),
    userId: 'U002',
    userName: 'Sara Ali',
    paymentMethod: 'qr',
  },
  {
    id: 'ORD003',
    items: [
      { ...menuItems[0], quantity: 2 },
      { ...menuItems[8], quantity: 2 },
    ],
    total: 1140,
    status: 'ready',
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
    userId: 'U003',
    userName: 'Omar Khan',
    paymentMethod: 'wallet',
  },
  {
    id: 'ORD004',
    items: [
      { ...menuItems[6], quantity: 4 },
      { ...menuItems[7], quantity: 1 },
    ],
    total: 380,
    status: 'placed',
    createdAt: new Date(Date.now() - 1000 * 60 * 1),
    userId: 'U004',
    userName: 'Fatima Begum',
    paymentMethod: 'credit',
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: 'T001',
    type: 'credit',
    amount: 5000,
    description: 'Wallet top-up',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
    id: 'T002',
    type: 'debit',
    amount: 640,
    description: 'Order #ORD001',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24),
    orderId: 'ORD001',
  },
  {
    id: 'T003',
    type: 'debit',
    amount: 450,
    description: 'Order #ORD005',
    date: new Date(Date.now() - 1000 * 60 * 60 * 12),
    orderId: 'ORD005',
  },
  {
    id: 'T004',
    type: 'credit',
    amount: 2000,
    description: 'Wallet top-up',
    date: new Date(Date.now() - 1000 * 60 * 60 * 6),
  },
];

export const currentUser: User = {
  id: 'U001',
  name: 'M. Affan Ahmed',
  email: '23sp-052-se@students.uitu.edu.pk',
  role: 'student',
  walletBalance: 2500,
  creditLimit: 5000,
  creditUsed: 0,
};
