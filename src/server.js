const sequelize = require('../config/database');
const app = require('./app');

const PORT = process.env.PORT;

sequelize.sync();

app.listen(PORT, () => {
    console.log(`App is running on PORT ${PORT}`);
});