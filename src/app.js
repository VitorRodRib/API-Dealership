const express = require('express');
const sequelize = require('../config/database');

require('./models/Client');

sequelize.sync();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        status: "App is running"
    });
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`App is running on PORT ${PORT}`);
});