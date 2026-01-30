import express from 'express'

const app = express()

import mysql from 'mysql2/promise'

const pool = mysql.createPool({
    user:'root', 
    host: 'localhost',
    database:'shopleft',
    password: 'Jihaad04@'
})

const postShopLeftDb1 = async (email, first_name, last_name, password) => {
    await pool.query('INSERT INTO `users` (`email`, `first_name`, `last_name`, `password`) VALUES (?, ?, ?, ?);', [email, first_name, last_name, password])
}

await postShopLeftDb1('matthewbrown@lifechoices.co.za', 'matthew', 'brown', 'matthewbrown'), ('imaancummingss13@gmail.com', 'imaan', 'cummings', 'imaan123');

const postShopLeftDb2 = async () => {
    await pool.query('INSERT INTO `products` (`product_code`,`product_name`, `product_price`, product_quantity`) VALUES (?,?,?,?);' , [product_code, product_name, product_price, product_quantity])
}

await postShopLeftDb2('baro1', 'Bar One', 9.99, 20), ('hand1', 'Hnady Andy', 19.00, 5), ('pota1', 'Potatoes', 38.99, 10), ('dome1', 'Domestos', 28.99, 2 ), ('kitk1', 'KitKat', 9.99, 5), ('coke1', 'Coca Cola', 23.00, 5);

const getUsers = async () => {
    try {
        const [rows] = await pool.query('SELECT * FROM users');
        console.log("Users Array:", rows); 
        return rows;
    } catch (err) {
        console.error("Error fetching users:", err);
    }
};

const getProducts = async () => {
    try {
        const [rows] = await pool.query('SELECT * FROM products');
        console.log("Products Array:", rows);
        return rows;
    } catch (err) {
        console.error("Error fetching products:", err);
    }
};

getUsers();
getProducts();


