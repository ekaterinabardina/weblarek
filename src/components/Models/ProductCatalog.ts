import { Item } from '../../types/index';

export class ProductCatalog {
    private itemsArray: Item[] = [];
    private itemCard: Item | null = null;

    // Сохраняем массив товаров в каталоге
    setItemsArray(items: Item[]): void {
        this.itemsArray = items;
    }

    // Получаем массив товаров
    getItemsArray(): Item[] {
        return this.itemsArray;
    }

    // Получаем товар по ID
    getItem(id: string): Item | undefined {
        return this.itemsArray.find(item => item.id === id);
    }

    // Сохраняем товар, который пользователь выбрал
    setItemCard(item: Item): void {
        this.itemCard = item;
    }

    // Получаем товар, который пользователь выбрал
    getItemCard(): Item | null {
        return this.itemCard;
    }
}