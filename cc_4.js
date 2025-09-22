// Coding Challenge 4a

let products = [
    { name: "Headphones", category: "electronics", price: 150, inventory: 14 },
    { name: "Nike Sneakers", category: "apparel", price: 120, inventory: 55 },
    { name: "Eggs", category: "groceries", price: 7, inventory: 30 },
    { name: "Candles", category: "household", price: 25, inventory: 42 },
    { name: "Portable Battery", category: "electronics", price: 30, inventory: 18 }
];

for (let product of products) {
    switch (product.category) {
        case "electronics":
            product.price *= 0.8;
            break;
        case "apparel":
            product.price *= 0.85;
            break;
        case "groceries":
        case "household":
            product.price *=0.9;
            break;
        default:
            break;
    }
}

let customers = [
    {id: 1, type: "regular",
        cart: [{name: "Headphones", quantity: 2},
            {name: "Candles", quantity: 2}]},
    {id: 2, type: "student",
        cart: [{name: "Nike Sneakers", quantity: 2},
            {name: "Portable Battery", quantity: 1}]},
    {id: 3, type: "senior",
        cart: [{name: "Eggs", quantity: 2},
            {name: "Candles", quantity: 3}]},       
] //customers items in carts


for (let customer of customers) {
    let subtotal = 0;

    for (let item of customer.cart) {
        let product = products.find(p => p.name === item.name);

        if (product && product.inventory >= item.quantity) {
            subtotal += product.price * item.quantity;
            product.inventory -= item.quantity;
        }

    }
let extraDiscount = 0;
if (customer.type === "student") {
    extraDiscount = 0.05; //5% student discount
} else if (customer.type=== "senior") {
    extraDiscount = 0.07; //7% senior discount
} else {
    extraDiscount = 0;
}

    let finalTotal = subtotal * (1 - extraDiscount);
    console.log(`Customer ${customer.id} (${customer.type}): $${finalTotal.toFixed(2)}`);
}

for (let key in products[0]) {
    console.log(`${key}: ${products[0][key]}`);
}

for (let [key, value] of Object.entries(products[1])) {
    console.log(`${key}: ${value}`);
}

