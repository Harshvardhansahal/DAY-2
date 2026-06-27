const express = require('express');
const app = express();
app.get('/', (req,res) => {
    res.send('Hello world');
})

app.get('/about', (req,res) => {
    res.send('This is the About page');
})

app.get('/home', (req,res) => {
    res.send('This is the Home page');
})

app.listen(3000);


// npx nodemon server.js  : is used to run the server and automatically restart it when changes are made to the code.   