const express = require('express');

require('./models/Client');
require('./models/Vehicle');
require('./models/AutoPart');

const app = express();
app.use(express.json());

const clientRoutes = require('./routes/clientRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const autoPartRoutes = require('./routes/autoPartRoutes');

app.use('/clients', clientRoutes);
app.use('/vehicles', vehicleRoutes);
app.use('/auto-parts', autoPartRoutes);

/*app.get('/', (req, res) => {
    res.json({
        status: "App is running"
    });
});*/

module.exports = app;