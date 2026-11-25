
const vehicleService = require('../services/vehicleService');

exports.create = async (req, res, next) => {
    try {
        const vehicle = await vehicleService.create(req.body);

        return res.status(201).json(vehicle);
    } catch (error) {
        next(error);
    }
};

exports.findAll = async (req, res, next) => {
    try {
        const vehicles = await vehicleService.findAll();

        return res.status(200).json(vehicles);
    } catch (error) {
        next(error);    
    }
};

exports.findById = async (req, res, next) => {
    try {
        const vehicle = await vehicleService.findById(req.params.id);

        return res.status(200).json(vehicle);
    } catch (error) {
        next(error);
    }
};

exports.update = async (req, res, next) => {
    try {
        const vehicle = await vehicleService.update(
            req.params.id,
            req.body
        );

        return res.status(200).json(vehicle);
    } catch (error) {
        next(error);
    }
};

exports.delete = async (req, res, next) => {
    try {
        await vehicleService.delete(req.params.id);

        return res.status(204).send();
    } catch (error) {
        next(error);
    }
};
