const Vehicle = require('../models/Vehicle');
const clientService = require('./clientService');

exports.create = async (data) => {
    // Check if client exists
    await clientService.findById(data.clientId);

    const vehicle = await Vehicle.create(data);

    return vehicle;
};

exports.findAll = async () => {
    const vehicles = await Vehicle.findAll();

    if(!vehicles) {
        const error = new Error('Can not get vehicles');
        error.status = 500;
        throw error;
    }

    return vehicles;
};

exports.findById = async (id) => {
    const vehicle = await Vehicle.findByPk(id);

    if(!vehicle) {
        const error = new Error('Vehicle not found');
        error.status = 404;
        throw error;
    }

    return vehicle;
};

exports.update = async (id, data) => {
    const vehicle = await this.findById(id);

    if(data.clientId !== undefined) {
        // Check if client exists
        await clientService.findById(data.clientId);
    }

    await vehicle.update(data);
    await vehicle.save();

    return vehicle;
};

exports.delete = async (id) => {
    const vehicle = await this.findById(id);

    await vehicle.destroy();
};