export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';
export type TPayment = 'card' | 'cash';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export interface ApiProductsResponse {
  items: IProduct[];
  total: number;
}

export interface CreateOrderRequest {
  buyer: IBuyer;
  products: IProduct[];
}

export interface OrderConfirmation {
  orderId: string;
  totalAmount: number;
  status: 'success' | 'error';
  timestamp: string;
} 

export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

export interface IBuyer {
    payment: TPayment;
    email: string;
    phone: string;
    address: string;
}

export interface BuyerErrors {
    payment?: string;
    email?: string;
    phone?: string;
    address?: string;
}