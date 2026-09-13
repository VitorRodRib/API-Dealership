const Client = require('../models/Client');

exports.create = async (data) => {
    const client = await Client.create(data);

    return client;
};

exports.findAll = async () => {
    const clients = await Client.findAll();

    if(!clients)
        throw new Error('Can not get clients');

    return clients;
};

exports.findById = async (id) => {
    const client = await Client.findByPk(id);

    if(!client)
        throw new Error('Client not found');

    return client;
};

exports.update = async (id, data) => {
    const client = await this.findById(id);
    
    await client.update(data);
    await client.save();

    return client;
};

exports.delete = async (id) => {
    const client = await this.findById(id);

    await client.destroy();
};