
const request = require('supertest');

jest.mock('../../controllers/vehicleController.js');

const vehicleController = require('../../controllers/vehicleController');
const app = require('../../app');

app.use((err, req, res, next) => {
    const status = err.status || 500;

    res.status(status).json({
        message: err.message || 'Internal Server Error'
    });
});

describe('Vehicle Routes', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('POST /vehicles', () => {
        test('should create a vehicle and return status 201', async () => {
            const data = {
                clientId: 1,
                purchaseDate: '2024-05-15T14:30:00.000Z'
            };

            const vehicle = {
                id: 1,
                ...data
            };

            vehicleController.create.mockImplementation((req, res) => {
                res.status(201).json(vehicle);
            });

            const response = await request(app)
                .post('/vehicles')
                .send(data);

            expect(response.status).toBe(201);
            expect(response.body).toEqual(vehicle);
            expect(vehicleController.create).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when vehicle creation fails', async () => {
            const error = new Error('Client not found');
            error.status = 404;

            vehicleController.create.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app)
                .post('/vehicles')
                .send({
                    clientId: 999,
                    purchaseDate: '2024-05-15T14:30:00.000Z'
                });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Client not found');
        });
    });

    describe('GET /vehicles', () => {
        test('should list all vehicles and return status 200', async () => {
            const vehicles = [
                {
                    id: 1,
                    clientId: 1,
                    purchaseDate: '2024-05-15T14:30:00.000Z'
                },
                {
                    id: 2,
                    clientId: 2,
                    purchaseDate: '2024-08-20T10:00:00.000Z'
                }
            ];

            vehicleController.findAll.mockImplementation((req, res) => {
                res.status(200).json(vehicles);
            });

            const response = await request(app).get('/vehicles');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(vehicles);
            expect(vehicleController.findAll).toHaveBeenCalledTimes(1);
        });

        test('should return an empty array when there are no vehicles', async () => {
            vehicleController.findAll.mockImplementation((req, res) => {
                res.status(200).json([]);
            });

            const response = await request(app).get('/vehicles');

            expect(response.status).toBe(200);
            expect(response.body).toEqual([]);
        });

        test('should forward the error when listing vehicles fails', async () => {
            const error = new Error('Error listing vehicles');

            vehicleController.findAll.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).get('/vehicles');

            expect(response.status).toBe(500);
            expect(response.body.message).toBe('Error listing vehicles');
        });
    });

    describe('GET /vehicles/:id', () => {
        test('should return a vehicle by id', async () => {
            const vehicle = {
                id: 1,
                clientId: 1,
                purchaseDate: '2024-05-15T14:30:00.000Z'
            };

            vehicleController.findById.mockImplementation((req, res) => {
                res.status(200).json(vehicle);
            });

            const response = await request(app).get('/vehicles/1');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(vehicle);
            expect(vehicleController.findById).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when the search fails', async () => {
            const error = new Error('Vehicle not found');
            error.status = 404;

            vehicleController.findById.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).get('/vehicles/1');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Vehicle not found');
        });
    });

    describe('PUT /vehicles/:id', () => {
        test('should update a vehicle and return status 200', async () => {
            const data = {
                clientId: 2,
                purchaseDate: '2025-01-10T16:45:00.000Z'
            };

            const updatedVehicle = {
                id: 1,
                ...data
            };

            vehicleController.update.mockImplementation((req, res) => {
                res.status(200).json(updatedVehicle);
            });

            const response = await request(app)
                .put('/vehicles/1')
                .send(data);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(updatedVehicle);
            expect(vehicleController.update).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when the update fails', async () => {
            const error = new Error('Vehicle not found');
            error.status = 404;

            vehicleController.update.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app)
                .put('/vehicles/1')
                .send({
                    purchaseDate: '2025-01-10T16:45:00.000Z'
                });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Vehicle not found');
        });
    });

    describe('DELETE /vehicles/:id', () => {
        test('should delete a vehicle and return status 204', async () => {
            vehicleController.delete.mockImplementation((req, res) => {
                res.status(204).send();
            });

            const response = await request(app).delete('/vehicles/1');

            expect(response.status).toBe(204);
            expect(response.text).toBe('');
            expect(vehicleController.delete).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when delete fails', async () => {
            const error = new Error('Vehicle not found');
            error.status = 404;

            vehicleController.delete.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).delete('/vehicles/1');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Vehicle not found');
        });
    });
});
