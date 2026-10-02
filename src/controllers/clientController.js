const clientService =  require('../services/clientService');

exports.create = async (req, res, next) => {
    try {
        const client = await clientService.create(req.body);

        return res.status(201).json(client);
    } catch (error) {
        next(error);
    }
};

exports.findAll = async (req, res, next) => {
    try {
        const clients = await clientService.findAll();

        return res.status(200).json(clients);
    } catch (error) {
        next(error);
    }
};

exports.findById = async (req, res, next) => {
    try {
        const client =await clientService.findById(req.params.id);

        return res.status(200).json(client);
    } catch (error) {
        next(error);
    }
};

exports.update = async (req, res, next) => {
    try {
        const client_updated = await clientService.update(
            req.params.id,
            req.body
        );

        return res.status(200).json(client_updated);
    } catch (error) {
        next(error);
    }
};

exports.delete = async (req, res, next) => {
    try {
        await clientService.delete(req.params.id);

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};