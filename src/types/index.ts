export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export interface Item {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

export type TPayment = 'card' | 'cash' | '';

export interface Buyer {
    payment: TPayment;
    email: string;
    phone: string;
    address: string;
}

export type TValidate = Partial<Record<keyof Buyer, string>>;

// Данные каталога, полученные с сервера
export interface ProductList {
    total: number;
    items: Item[];
}

// Данные заказа, отправляемые на сервер
export interface Order extends Buyer {
    total: number;
    items: string[];
}

// Ответ сервера после оформления заказа (описывает подтверждение покупки от сервера)
export interface OrderResult {
    id: string;
    total: number;
}
