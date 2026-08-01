const express = require('express');
const bodyParser = require('body-parser');

const app = express();

require('./db');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const userRoutes = require('./routes/user');

app.use('/', userRoutes);

app.listen(3000, () => {

    console.log("Server running on http://localhost:3000");

});