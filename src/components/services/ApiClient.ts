import { IApi } from "../../types";
import { Api } from "../base/Api";
import { ApiPostMethods } from "../../types";
import { ApiProductsResponse, CreateOrderRequest, OrderConfirmation } from "../../types";

export class ApiClient {
  private api: Api;

  constructor(api: Api) {
    this.api = api;
  }

  async getProducts(): Promise<ApiProductsResponse> {
    return this.api.get('/product/');
  }

  async createOrder(orderData: CreateOrderRequest): Promise<OrderConfirmation> {
    return this.api.post('/order/', orderData);
  }
}