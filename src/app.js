const express = require('express');

require('./models/Client');
require('./models/Vehicle');

const app = express();
app.use(express.json());

const clientRoutes = require('./routes/clientRoutes');

app.use('/clients', clientRoutes);

/*app.get('/', (req, res) => {
    res.json({
        status: "App is running"
    });
});*/

module.exports = app;