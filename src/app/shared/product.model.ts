export enum Status {
  Available = 'Available',
  OutOfStock = 'OutOfStock',
  PreOrder = 'PreOrder'
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  createdAt: Date;
  status: Status;
  isDiscount: boolean;
  quantity: number;

  specs?: {
    ram: string;
  };
}
