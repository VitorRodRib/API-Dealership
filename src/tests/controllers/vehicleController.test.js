
const vehicleController = require('../../controllers/vehicleController');
const vehicleService = require('../../services/vehicleService');

jest.mock('../../services/vehicleService');

describe('Vehicle Controller', () => {
    let req;
    let res;
    let next;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            body: {},
            params: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
            send: jest.fn().mockReturnThis()
        };

        next = jest.fn();
    });

    describe('create', () => {
        it('should create a vehicle and return status 201', async () => {
            const data = {
                purchaseDate: "2022-05-15T14:30:00.000Z",
                clientId: 7
            };

            const vehicle = { 
                id: 1,
                ...data
             };

            req.body = vehicle;

            vehicleService.create.mockResolvedValue(vehicle);

            await vehicleController.create(req, res, next);

            expect(vehicleService.create).toHaveBeenCalledWith(req.body);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(vehicle);
            expect(next).not.toHaveBeenCalled();
        });

        it('should call next with error when creation fails', async () => {
            const error = new Error('Client not found');

            vehicleService.create.mockRejectedValue(error);

            await vehicleController.create(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe('findAll', () => {
        it('should return all vehicles with status 200', async () => {
            const vehicles = [
                {
                    id: 1,
                    purchaseDate: "2022-05-15T14:30:00.000Z",
                    clientId: 7
                },
                {
                    id: 2,
                    purchaseDate: "2026-11-15T14:30:00.000Z",
                    clientId: 3
                }
            ];

            vehicleService.findAll.mockResolvedValue(vehicles);

            await vehicleController.findAll(req, res, next);

            expect(vehicleService.findAll).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(vehicles);
            expect(next).not.toHaveBeenCalled();
        });

        it('should call next with error when retrieval fails', async () => {
            const error = new Error('Can not get vehicles');

            vehicleService.findAll.mockRejectedValue(error);

            await vehicleController.findAll(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe('findById', () => {
        it('should return a vehicle with status 200', async () => {
            const data = {
                purchaseDate: "2022-05-15T14:30:00.000Z",
                clientId: 7
            };

            const vehicle = { 
                id: 1,
                ...data
             };

            req.params.id = '1';

            vehicleService.findById.mockResolvedValue(vehicle);

            await vehicleController.findById(req, res, next);

            expect(vehicleService.findById).toHaveBeenCalledWith('1');
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(vehicle);
            expect(next).not.toHaveBeenCalled();
        });

        it('should call next with error when vehicle is not found', async () => {
            const error = new Error('Vehicle not found');

            req.params.id = '999';

            vehicleService.findById.mockRejectedValue(error);

            await vehicleController.findById(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe('update', () => {
        it('should update a vehicle and return status 200', async () => {
            const data = {
                purchaseDate: "2022-05-15T14:30:00.000Z",
                clientId: 7
            };

            const updatedVehicle = { 
                id: 1,
                ...data
             };

            req.params.id = '1';
            req.body = data;

            vehicleService.update.mockResolvedValue(updatedVehicle);

            await vehicleController.update(req, res, next);

            expect(vehicleService.update).toHaveBeenCalledWith(
                '1',
                req.body
            );

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(updatedVehicle);
            expect(next).not.toHaveBeenCalled();
        });

        it('should call next with error when update fails', async () => {
            const error = new Error('Vehicle not found');

            req.params.id = '999';

            vehicleService.update.mockRejectedValue(error);

            await vehicleController.update(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe('delete', () => {
        it('should delete a vehicle and return status 204', async () => {
            req.params.id = '1';

            vehicleService.delete.mockResolvedValue(undefined);

            await vehicleController.delete(req, res, next);

            expect(vehicleService.delete).toHaveBeenCalledWith('1');
            expect(res.status).toHaveBeenCalledWith(204);
            expect(res.send).toHaveBeenCalled();
            expect(next).not.toHaveBeenCalled();
        });

        it('should call next with error when deletion fails', async () => {
            const error = new Error('Vehicle not found');

            req.params.id = '999';

            vehicleService.delete.mockRejectedValue(error);

            await vehicleController.delete(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });
});
