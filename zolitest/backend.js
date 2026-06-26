// backend.js - Simulated Database using localStorage

// Products
function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

function addProduct(product) {
    let products = getProducts();
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
}

function deleteProduct(index) {
    let products = getProducts();
    products.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(products));
}

// Users
function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function addUser(user) {
    let users = getUsers();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
}

function getUserByEmail(email) {
    return getUsers().find(u => u.email === email);
}

// Orders (for future expansion)
function getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

function addOrder(order) {
    let orders = getOrders();
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Current user session
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;