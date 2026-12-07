const AutoPart = require('../models/AutoPart');

exports.create = async (data) => {
    const autoPart = await AutoPart.create(data);

    return autoPart;
};

exports.findAll = async () => {
    const autoParts = await AutoPart.findAll();

    if(!autoParts) {
        const error = new Error('Can not get auto parts');
        error.status = 500;
        throw error;
    }

    return autoParts;
};

exports.findById = async (id) => {
    const autoPart = await AutoPart.findByPk(id);

    if(!autoPart) {
        const error = new Error('Auto part not found');
        error.status = 404;
        throw error;
    }

    return autoPart;
};

exports.update = async (id, data) => {
    const autoPart = await this.findById(id);

    await autoPart.update(data);
    await autoPart.save();

    return autoPart;
};

exports.delete = async (id) => {
    const autoPart = await this.findById(id);

    await autoPart.destroy();
};