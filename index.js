// import the express module
const express = require('express')
// initializes the express application by calling express
const server = express();
// defines route handlers
server.get('/', (req, res) => res.send("<h1>Welcome to express server</h1>"));
server.get('/about', (req, res) => res.send("<h1>About this application</h1>"));
server.get('/contact', (req, res) => res.send("<h1>Contact page</h1>"));
server.get('/products', (req, res) => res.json(productList));
server.get('/api/user', (req, res) => res.json(user));

// List of products
const productList = [
    {
        name: "Laptop",
        category: "Electronics",
        price: 1200
    },

     {
        name: "Keyboard",
        category: "Accessories",
        price: 890
    },

     {
        name: "Mouse",
        category: "Accessories",
        price: 839
    },
]
// user object
const user = {
    name: "Isaac Morgan",
    course: "Software Engineering",
    email: "morganisaackojo4477@gmail.com",
    age: 16
};
// starts the server and listen on port 8000
server.listen(8000, "127.0.0.1", () => { console.log("My server is listening on port 8000") })
