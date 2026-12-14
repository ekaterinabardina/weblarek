import { Item } from '../../types/index';

export class ShoppingCart {
    private items: Item[] = [];

    // Добавляем товар в корзину
    addItem(item: Item): void {
        this.items.push(item);
    }

    // Получаем товары из корзины
    getItems(): Item[] {
        return this.items;
    }

    // Удаляем товар из корзины
    removeItem(id: string): void {
        this.items = this.items.filter(item => item.id !== id);
    }

    // Очищаем корзину
    clear(): void {
        this.items = [];
    }

    // Считаем общую стоимость товаров
    getTotal(): number {
        return this.items.reduce((total, item) => total + (item.price ?? 0), 0);
    }

    // Считаем количество товаров
    getCount(): number {
        return this.items.length;
    }

    // Проверяем наличие товара
    hasItem(id: string): boolean {
        return this.items.some(item => item.id === id);
    }
}