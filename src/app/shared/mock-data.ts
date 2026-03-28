import { Product, Status } from './product.model';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Angular Course',
    description: 'Learn Angular',
    price: 1200,
    createdAt: new Date(),
    status: Status.Available,
    isDiscount: true,
    quantity: 5,
    specs: { ram: '8GB' }
  },
  {
    id: '2',
    title: 'React Course',
    description: 'Learn React',
    price: 800,
    createdAt: new Date(),
    status: Status.OutOfStock,
    isDiscount: false,
    quantity: 0,
    specs: null as any
  },
  {
    id: '3',
    title: 'Vue Course',
    description: 'Learn Vue',
    price: 950,
    createdAt: new Date(),
    status: Status.PreOrder,
    isDiscount: true,
    quantity: 3,
    specs: { ram: '16GB' }
  }
];
