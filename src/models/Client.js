const { DataTypes } = require('@sequelize/core');
const sequelize = require('../../config/database');

const Client = sequelize.define(
    'Client',
    {
        firstName: {
            type: DataTypes.STRING,
            allowNull: false
        },

        lastName: {
            type: DataTypes.STRING,
            allowNull: false
        },

        address: {
            type: DataTypes.STRING,
            allowNull: false
        },

        phoneNumber: {
            type: DataTypes.STRING(20),
            allowNull: false
        }
    }
);

module.exports = Client;