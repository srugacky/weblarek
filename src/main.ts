import './scss/styles.scss';
import { Catalog } from "./components/Models/Catalog.ts"
import { Basket } from './components/Models/Basket.ts';
import { Buyer } from './components/Models/Buyer.ts';
import { apiProducts } from './utils/data.ts';
import { Api } from './components/base/Api.ts';
import { ApiClient } from './components/services/ApiClient.ts';
import { API_URL } from './utils/constants.ts';

const catalog = new Catalog();
const basket = new Basket();
const buyer = new Buyer();

console.log("====== ПРОВЕРКА CATALOG =======");

catalog.saveCatalog(apiProducts.items);
console.log("Массив товаров из каталога: ", catalog.getCatalog());
console.log("Количество товаров в каталоге: ", catalog.getCatalog().length);

const firstProductId = apiProducts.items[0].id;
console.log("Найден товар по ID ", firstProductId, ": ", catalog.getCardById(firstProductId));

const secondProductId = apiProducts.items[3].id;
console.log("Найден товар по ID ", secondProductId, ": ", catalog.getCardById(secondProductId));

const selectedProduct = apiProducts.items[2];
console.log("Выбранный товар до сохранения: ", catalog.getSelectedCard());
catalog.saveSelectedCard(selectedProduct);
console.log("Товар, который мы должны выбрать: ", selectedProduct);
console.log("Товар, который мы действительно выбрали: ", catalog.getSelectedCard());

const newSelectedProduct = apiProducts.items[1];
catalog.saveSelectedCard(newSelectedProduct);
console.log("Следующий товар, который мы должны выбрать: ", newSelectedProduct);
console.log("Товар, который мы действительно выбрали: ", catalog.getSelectedCard());


console.log("====== ПРОВЕРКА BASKET ======");

basket.addProduct(apiProducts.items[0]);
basket.addProduct(apiProducts.items[1]);
basket.addProduct(apiProducts.items[2]);

console.log("Товары в корзине: ", basket.getBasket());
console.log("Стоимость товаров в корзине: ", basket.getCost());
console.log("Количество товаров в корзине: ", basket.getQuantity());
console.log("Наличие в корзине товара с ID ", firstProductId, ": ", basket.availabilityProduct(firstProductId));
console.log("Наличие в корзине товара с ID ", secondProductId, ": ", basket.availabilityProduct(secondProductId));

basket.deleteProduct(apiProducts.items[0]);
console.log("___ ПРОВЕРКА КОРЗИНЫ ПОСЛЕ УДАЛЕНИЕ ПЕРВОГО ТОВАРА ___");
console.log("Товары в корзине: ", basket.getBasket());
console.log("Стоимость товаров в корзине: ", basket.getCost());
console.log("Количество товаров в корзине: ", basket.getQuantity());
console.log("Наличие в корзине товара с ID ", firstProductId, ": ", basket.availabilityProduct(firstProductId));


basket.deleteBasket();
console.log("Товары в корзине после удаления корзины: ", basket.getBasket());

console.log("====== ПРОВЕРКА BUYER ======");

buyer.setPayment('card');
buyer.setEmail('user@test.com');
buyer.setPhone('+79001234567');
buyer.setAddress('г. Москва, ул. Примерная, д. 1');

console.log("Данные покупателя: ", buyer.getDataBuyer());
console.log("Ошибки валидации: ", buyer.checkDataBuyer());

buyer.setEmail('неправильный_email');
console.log("Ошибки после неверного Email: ", buyer.checkDataBuyer());

buyer.setPhone('');
console.log("Ошибки после неверного Email и Phone: ", buyer.checkDataBuyer());

buyer.clearDataBuyer();
console.log("Данные покупателя после удаления данных: ", buyer.getDataBuyer());
console.log("Ошибки после удаления данных: ", buyer.checkDataBuyer());


// РАБОТА С API

const api = new Api(API_URL);

const apiClient = new ApiClient(api);

const catalogApi= new Catalog();

(async () => {
  try {
    const productsResponse = await apiClient.getProducts();

    catalogApi.saveCatalog(productsResponse.items);

    console.log('Каталог после загрузки с сервера:', catalogApi.getCatalog());
    console.log('Количество товаров:', catalogApi.getCatalog().length);
  } catch (error) {
    console.error('Ошибка при загрузке товаров:', error);
  }
})();
