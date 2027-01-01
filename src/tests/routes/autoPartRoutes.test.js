const request = require('supertest');

jest.mock('../../controllers/autoPartController.js');

const autoPartController = require('../../controllers/autoPartController');
const app = require('../../app');
const Test = require('supertest/lib/test');
const expectCookies = require('supertest/lib/cookies');

app.use((err, req, res, next) => {
    const status = err.status || 500;

    res.status(status).json({
        message: err.message || 'Internal Server Error'
    });
});

describe('Auto Part Routes', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('POST /auto-parts', () => {
        test('should create an auto part and return status 201', async () => {
            const data = {
                description: "Virabrequim",
                handlingLaborRate: 200.00,
                availableStock: 10
            };

            const autoPart = {
                id: 1,
                ...data
            };

            autoPartController.create.mockImplementation((req, res) => {
                res.status(201).json(autoPart);
            });

            const response = await request(app).post('/auto-parts').send(data);

            expect(response.status).toBe(201);
            expect(response.body).toEqual(autoPart);
            expect(autoPartController.create).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when the auto part creation fails', async () => {
            const error = new Error('Error when creating auto part');

            autoPartController.create.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app)
                .post('/auto-parts')
                .send({ description: 'Virabrequim' });

            expect(response.status).toBe(500);
            expect(response.body.message).toBe('Error when creating auto part');
        });
    });

    describe('GET /auto-parts', () => {
        test('should list all auto parts and return status 200', async () => {
            const autoParts = [
                {
                    id: 1,
                    description: "Virabrequim",
                    handlingLaborRate: 200.00,
                    availableStock: 10
                },
                {
                    id: 2,
                    description: "Carburador",
                    handlingLaborRate: 155.00,
                    availableStock: 8
                }
            ];

            autoPartController.findAll.mockImplementation((req, res) => {
                res.status(200).json(autoParts);
            });

            const response = await request(app).get('/auto-parts');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(autoParts);
            expect(autoPartController.findAll).toHaveBeenCalledTimes(1);
        });

        test('should return an empty array when there are no auto parts', async () => {
            autoPartController.findAll.mockImplementation((req, res) => {
                res.status(200).json([]);
            });

            const response = await request(app).get('/auto-parts');

            expect(response.status).toBe(200);
            expect(response.body).toEqual([]);
        });

        test('should forward the error when listing auto parts fails', async () => {
            const error = new Error('Error listing auto parts');

            autoPartController.findAll.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).get('/auto-parts');

            expect(response.status).toBe(500);
            expect(response.body.message).toBe('Error listing auto parts');
        });
    });

    describe('GET /auto-parts/:id', () => {
        test('should return an auto part by id', async () => {
            const autoPart = {
                id: 1,
                description: "Virabrequim",
                handlingLaborRate: 200.00,
                availableStock: 10
            };

            autoPartController.findById.mockImplementation((req, res) => {
                res.status(200).json(autoPart);
            });

            const response = await request(app).get('/auto-parts/1');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(autoPart);
            expect(autoPartController.findById).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when the search fails', async () => {
            const error = new Error('Auto part not found');
            error.status = 404;

            autoPartController.findById.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).get('/auto-parts/1');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Auto part not found');
        });
    });

    describe('PUT /auto-parts/:id', () => {
        test('should update an auto part and return status 200', async () => {
            const data = {
                handlingLaborRate: 110.00,
                availableStock: 25
            };

            const updatedAutoPart = {
                id: 1,
                ...data
            };

            autoPartController.update.mockImplementation((req, res) => {
                res.status(200).json(updatedAutoPart);
            });

            const response = await request(app)
                .put('/auto-parts/1')
                .send(data);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(updatedAutoPart);
            expect(autoPartController.update).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when the update fails', async () => {
            const error = new Error('Auto part not found');
            error.status = 404;

            autoPartController.update.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app)
                .put('/auto-parts/1')
                .send({ description: 'Cárter' });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Auto part not found');
        });
    });

    describe('DELETE /auto-parts/:id', () => {
        test('should delete an auto part and return status 204', async () => {
            autoPartController.delete.mockImplementation((req, res) => {
                res.status(204).send();
            });

            const response = await request(app).delete('/auto-parts/1');

            expect(response.status).toBe(204);
            expect(response.text).toBe('');
            expect(autoPartController.delete).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when delete fails', async () => {
            const error = new Error('Auto part not found');
            error.status = 404;

            autoPartController.delete.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).delete('/auto-parts/1');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Auto part not found');
        });
    });
});