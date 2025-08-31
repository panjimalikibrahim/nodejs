const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const {loadContact, findContact} = require('./utils/contacts');

const app = express();
const port = 3000


app.set('view engine', 'ejs');

app.set('layout', 'layouts/main-layout'); 

// third-party middleware
app.use(expressLayouts);


// built-in middleware
app.use(express.static('public'));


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
  layout: 'layouts/main-layout',
  title: 'halaman about'
});

});

app.get('/contact', (req, res) => {
  const contacts = loadContact()
  res.render('contact',  {
    layout: 'layouts/main-layout',
    title: 'halaman contact',
    contacts,
  });
});

app.get('/contact/:nama', (req, res) => {
  const contact = findContact(req.params.nama);

  res.render('detail',  {
    layout: 'layouts/main-layout',
    title: 'halaman detail contact',
    contact,
  });
});



app.use((req, res) => {
    res.status(404);
    res.send('<h1>404</h1>');
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})




