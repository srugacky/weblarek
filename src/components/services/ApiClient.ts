import { IApi } from "../../types";
import { ApiProductsResponse, CreateOrderRequest, OrderConfirmation } from "../../types";

export class ApiClient {
  private api: IApi;

  constructor(api: IApi) {
    this.api = api;
  }

  getProducts(): Promise<ApiProductsResponse> {
    return this.api.get('/product/');
  }

  createOrder(orderData: CreateOrderRequest): Promise<OrderConfirmation> {
    return this.api.post('/order/', orderData);
  }
}