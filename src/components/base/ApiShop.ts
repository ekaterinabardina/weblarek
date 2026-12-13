import { IApi, ProductList, Order, OrderResult } from '../../types/index';

export class ApiShop {
    protected api: IApi;

    constructor(api: IApi) {
        this.api = api;
    }

    // Получаем список товаров с сервера
    getProductList(): Promise<ProductList> {
        return this.api.get<ProductList>('/product/');
    }

    // Отправляем заказ на сервер
    createOrder(order: Order): Promise<OrderResult> {
        return this.api.post<OrderResult>('/order/', order);
    }
}