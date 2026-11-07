const { DataTypes } = require('@sequelize/core');
const sequelize = require('../../config/database');

const Client = require('./Client');

const Vehicle = sequelize.define(
    'Vehicle',
    {
        purchaseDate: {
            type: DataTypes.DATE,
            allowNull: false
        },

        clientId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Client,
                key: 'id'
            }
        }
    }
);

module.exports = Vehicle;