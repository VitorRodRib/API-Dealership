const Vehicle = require('../models/Vehicle');
const Client = require('../models/Client');

exports.create = async (data) => {
    const client = await Client.findByPk(data.clientId);

    if(!client)
        throw new Error('Client not found');

    const vehicle = await Vehicle.create(data);

    return vehicle;
};

exports.findAll = async () => {
    const vehicles = await Vehicle.findAll();

    if(!vehicles)
        throw new Error('Can not get vehicles');

    return vehicles;
};

exports.findById = async (id) => {
    const vehicle = await Vehicle.findByPk(id);

    if(!vehicle)
        throw new Error('Vehicle not found');

    return vehicle;
};

exports.update = async (id, data) => {
    const vehicle = await this.findById(id);

    if(data.clientId !== undefined) {
        const client = await Client.findByPk(data.clientId);

        if(!client)
            throw new Error('Client not found');
    }

    await vehicle.update(data);
    await vehicle.save();

    return vehicle;
};

exports.delete = async (id) => {
    const vehicle = await this.findById(id);

    await vehicle.destroy();
};