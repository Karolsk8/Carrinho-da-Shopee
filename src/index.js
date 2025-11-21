import * as cartServace from "./services/cart.js"
import createItem from "./services/item.js";
const cart = []
const myWhishList = []

console.log("Welcome to the your Shopee cart ! ");

const item1 = await createItem("Nintendo 2 ", 1900,3);
const item2 = await createItem("Nintendo 1 ", 1500, 1 );

await cartServace.addItem(cart, item1);
await cartServace.addItem(cart,item2);

await cartServace.removeItem(cart,item1);

await cartServace.displaycart(cart);



await cartServace.calculateTotal(cart) 