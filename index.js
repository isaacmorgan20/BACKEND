// ============ REQUIRED FILES ====================
// ------------- REQUIRING EXPRESS -----------
const express = require('express');
// ------------- REQUIRING PATH ---------------
const path = require('path')
// ---------------- SERVER --------------
const server = express();

// ============= MIDDLEWARE DEFINITIONS =============
server.use(express.json());
server.use(express.static(path.join(__dirname, 'public')));
server.use(express.urlencoded({extended: true}))

server.use((req,res,next) => {
  console.log(`${req.method} ${req.url}`);
  next();
})

// ===================  ROUTE ====================
// ------ Home ----------
server.get('/', (req,res) => {
  res.send(path.join(__dirname, 'public','index.html'))
})
// ------ About ----------
server.get('/about', (req,res) => {
  res.send(path.join(__dirname,'public', 'about.html')) 
})
// ----- Form -----------
server.post('/form', (req, res) => {
  res.send('Form received')
  console.log(req.body)
})
// -------- Update --------
server.put('/update', (req,res) => {
  res.send('Form updated')
})
// ------- Delete ---------
server.delete('/delete',(req,res) => {
  res.send('Data deleted')
})

// ========== PORT ==================
server.listen(7000, () => {console.log('Hi, running on port 7000')})