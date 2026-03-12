// requiring express
const express = require('express');
// requiring path
const path = require('path');
// server
const server = express();

// home page handler
const homePage = (req, res) => {
res.send('<h1>This is my Home page</h1>')
}
//about page handler
const aboutPage = (req,res) => {
  res.send('<h1>This is my About page</h1>')
}
// service page handler
const servicePage = (req,res) => {
  res.send('<h1>Service page</h1>')
}
// product page handler
const productPage = (req,res) => {
  res.json(product)
}
const product = [
  {
    name: "Laptop",
    price: 36,
  },
  {name: "Keyboard",
    price: 86,
  },
  {name: "mouse",
    price: 63,
  }
  ]


// home page middleware
const homePageMiddleware = (req,res,next) => {
    console.log('Middleware runnung');
 next()    
}
// about page middleware
const aboutPageMiddleware = (req,res,next) => {
  next();
}
// service page middleware
const servicepPageMiddleware = (req, res, next) => {
  console.log('service page middleware is running')
  next()
}
// product page middleware
const productPageMiddleware = (req,res,next) => {
  //  console.log('product page middleware is running')
  //  res.send('HI')
   next()
}

// homePage Route
server.get('/', homePageMiddleware ,homePage)
// aboutPage Route
server.get('/about', aboutPageMiddleware , aboutPage)
// service page route
server.get('/service', servicepPageMiddleware, servicePage)
// product page route
server.get('/product', productPageMiddleware, productPage)
// path Route
server.use(express.static(path.join(__dirname, 'public')))


// server on listening
server.listen(4000, '127.0.0.1', () => {console.log('Hi, am runing on port 4000')})