const autoPartService = require('../services/autoPartService');

exports.create = async (req, res, next) => {
    try {
        const autoPart = await autoPartService.create(req.body);

        return res.status(201).json(autoPart);
    } catch (error) {
        next(error);
    }
};

exports.findAll = async (req, res, next) => {
    try {
        const autoParts = await autoPartService.findAll();

        return res.status(200).json(autoParts);
    } catch (error) {
        next(error);
    }
};

exports.findById = async (req, res, next) => {
    try {
        const autoPart = await autoPartService.findById(req.params.id);

        return res.status(200).json(autoPart);
    } catch (error) {
        next(error);
    }
};

exports.update = async (req, res, next) => {
    try {
        const autoPart_updated = await autoPartService.update(
            req.params.id,
            req.body
        );

        return res.status(200).json(autoPart_updated);
    } catch (error) {
        next(error);
    }
};

exports.delete = async (req, res, next) => {
    try {
        await autoPartService.delete(req.params.id);

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};