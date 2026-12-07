const { DataTypes } = require('@sequelize/core');
const sequelize = require('../../config/database');

const AutoPart = sequelize.define(
    'AutoPart',
    {
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        handlingLaborRate: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        availableStock: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }
);

module.exports = AutoPart;