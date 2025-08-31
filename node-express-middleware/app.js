const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const morgan = require('morgan');
const app = express();
const port = 3000


app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layouts/main-layout'); 

// third-party middleware
app.use(expressLayouts);
app.use(morgan('dev'));

// built-in middleware
app.use(express.static('public'));

// Application level middleware
app.use((req, res, next) => {
  console.log('Time: ', Date.now());
  next();
});

app.get('/', (req, res) => {
    const mahasiswa = [
      {
        nama: 'panji malik',
        email: 'panji@gmail.com'
      },
      {
        nama: 'doody kurniawan',
        email: 'dody@gmail.com'
      },
      {
        nama: 'izzuk murzaki',
        email: 'izul@gmail.com'
      },
    ]
    res.render('index', {
      nama: 'panjimalik',
      title: 'halaman home',
      mahasiswa,
      layout: 'layouts/main-layout',
    });
});

app.get('/about', (req, res) => {
  res.render('about', {
  layout: 'layouts/main-layout.ejs',
  title: 'halaman about'
});

});

app.get('/contact', (req, res) => {
  res.render('contact',  {
    layout: 'layouts/main-layout',
    title: 'halaman contact'
  });
})

app.get('/product/:id', (req, res) => {
    res.send(`Product ID : ${req.params.id} <br> Category ID : ${req.query.category}`);
})


app.use('/', (req, res) => {
    res.status(404);
    res.send('<h1>404</h1>');
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})




