import { Buyer } from '../../types/index';

export class BuyerData {
    payment: 'card' | 'cash' | '' = '';
    email: string = '';
    phone: string = '';
    address: string = '';

    // Сохраняем данные покупателя
    setData(data: Partial<Buyer>): void {
        Object.assign(this, data);
    }

    // Получаем данные покупателя
    getData(): Buyer {
        return {
            payment: this.payment,
            email: this.email,
            phone: this.phone,
            address: this.address
        };
    }

    // Очищаем данные покупателя
    clear(): void {
        this.payment = '';
        this.email = '';
        this.phone = '';
        this.address = '';
    }

    // Проверка данных покупателя
    validate(): Partial<Record<keyof Buyer, string>> {
        const errors: Partial<Record<keyof Buyer, string>> = {};

        if (!this.payment) {
            errors.payment = 'Выберите способ оплаты';
        }

        if (!this.email.trim()) {
            errors.email = 'Укажите email';
        }

        if (!this.phone.trim()) {
            errors.phone = 'Укажите телефон';
        }

        if (!this.address.trim()) {
            errors.address = 'Укажите адрес';
        }

        return errors;
    }
}