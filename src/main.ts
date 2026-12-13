import './scss/styles.scss';

import { ProductCatalog } from './components/Models/ProductCatalog';
import { ShoppingCart } from './components/Models/ShoppingCart';
import { BuyerData } from './components/Models/BuyerData';
import { apiProducts } from './utils/data';
import { Api } from './components/base/Api';
import { ApiShop } from './components/base/ApiShop';
import { API_URL } from './utils/constants';

const api = new Api(API_URL);
const apiShop = new ApiShop(api);

const catalog = new ProductCatalog();

// Проверка сохранения товаров setItemsArray() и getItemsArray()
catalog.setItemsArray(apiProducts.items);

console.log('Массив товаров из каталога:', catalog.getItemsArray());

// Проверка — найдём товар по его ID
console.log('Товар по ID', catalog.getItem('854cef69-976d-4c2a-a18c-2aa45046c390'));

// Проверка, что вернёт метод getItem(), если передать ему ID, которого нет в каталоге
console.log('Несуществующий товар:', catalog.getItem('неверный-id'));

//Проверка setItemCard() и getItemCard()
catalog.setItemCard(apiProducts.items[0]);

console.log('Выбранный товар:', catalog.getItemCard());

const cart = new ShoppingCart();

// Проверка addItem() и getItems()
cart.addItem(apiProducts.items[0]);
cart.addItem(apiProducts.items[1]);

console.log('Товары в корзине:', cart.getItems());

// Проверка getCount()
console.log('Количество товаров в корзине:', cart.getCount());

// Проверка getTotal()
console.log('Общая стоимость корзины:', cart.getTotal());

// Проверка hasItem()
console.log('Есть ли первый товар в корзине:', cart.hasItem('854cef69-976d-4c2a-a18c-2aa45046c390'));

// Проверка если товара нет в корзине
console.log('Есть ли х товар в корзине:', cart.hasItem('id товара, которого нет'));

// Проверка removeItem()
cart.removeItem('854cef69-976d-4c2a-a18c-2aa45046c390');

console.log('Корзина после удаления:', cart.getItems());
console.log('Количество товаров после удаления:', cart.getCount());
console.log('Сумма после удаления:', cart.getTotal());

// Проверка полной очистки корзины - clear()
cart.clear();

console.log('Корзина после очистки:', cart.getItems());
console.log('Количество товаров:', cart.getCount());
console.log('Общая стоимость:', cart.getTotal());

const buyer = new BuyerData();

// Проверка возвращения данных BuyerData — getData()
console.log('Начальные данные покупателя:', buyer.getData());

// Проверка сохранения данных BuyerData — setData()
buyer.setData({
    payment: 'card',
    email: 'test@example.com',
    phone: '+79990123456',
    address: 'Пермь, ул. Ленина, 1'
});

console.log('Данные покупателя после сохранения:', buyer.getData());

// Проверка частичного обновления данных BuyerData - setData() (Partial)
buyer.setData({
    email: 'newtest@example.com'
});

console.log('Данные после частичного обновления:', buyer.getData());

// Проверка, умеет ли класс BuyerData находить незаполненные поля - validate()
buyer.setData({
    email: ''
});

console.log('Ошибки при проверке данных:', buyer.validate());

// Все поля заполнены, ошибок быть не должно. Возвращает {}, если ошибок нет
buyer.setData({
    email: 'test@example.com'
});

console.log('Проверка заполненных данных:', buyer.validate());

// Проверка BuyerData — очистка данных
buyer.clear();

console.log('Данные покупателя после очистки:', buyer.getData());

apiShop.getProductList()
    .then((data) => {
        catalog.setItemsArray(data.items);

        console.log('Каталог товаров:', catalog.getItemsArray());
    })
    .catch((error) => {
        console.error('Ошибка при получении товаров:', error);
    });

