const express = require('express');

require('./models/Client');
require('./models/Vehicle');
require('./models/AutoPart');

const app = express();
app.use(express.json());

const clientRoutes = require('./routes/clientRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');

app.use('/clients', clientRoutes);
app.use('/vehicles', vehicleRoutes);

/*app.get('/', (req, res) => {
    res.json({
        status: "App is running"
    });
});*/

module.exports = app;