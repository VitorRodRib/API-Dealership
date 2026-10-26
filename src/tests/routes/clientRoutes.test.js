const request = require('supertest');

jest.mock('../../controllers/clientController.js');

const clientController = require('../../controllers/clientController');
const app = require('../../app');

app.use((err, req, res, next) => {
    const status = err.status || 500;

    res.status(status).json({
        message: err.message || 'Internal Server Error'
    });
});

describe('Client Routes', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('POST /clients', () => {
        test('should create a client and return status 201', async () => {
            const data = {
                firstName: 'João',
                lastName: 'Soares',
                address: 'Rua Grove',
                phoneNumber: '88999999999'
            };

            const client = {
                id: 1,
                ...data
            };

            clientController.create.mockImplementation((req, res) => {
                res.status(201).json(client);
            });

            const response = await request(app).post('/clients').send(data);

            expect(response.status).toBe(201);
            expect(response.body).toEqual(client);
            expect(clientController.create).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when the client creation fails', async () => {
            const error = new Error('Error when creating client');

            clientController.create.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app)
                .post('/clients')
                .send({ firstName: 'João' });

            expect(response.status).toBe(500);
            expect(response.body.message).toBe('Error when creating client');
        });
    });

    describe('GET /clients', () => {
        test('should list all clients and return status 200', async () => {
            const clients = [
                {
                    id: 1,
                    firstName: 'João',
                    lastName: 'Silva'
                },
                {
                    id: 2,
                    firstName: 'Maria',
                    lastName: 'Cordeiro'
                }
            ];

            clientController.findAll.mockImplementation((req, res) => {
                res.status(200).json(clients);
            });

            const response = await request(app).get('/clients');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(clients);
            expect(clientController.findAll).toHaveBeenCalledTimes(1);
        });

        test('should return an empty array when there are no clients', async () => {
            clientController.findAll.mockImplementation((req, res) => {
                res.status(200).json([]);
            });

            const response = await request(app).get('/clients');

            expect(response.status).toBe(200);
            expect(response.body).toEqual([]);
        });

        test('should forward the error when listing clients fails', async () => {
            const error = new Error('Error listing clients');

            clientController.findAll.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).get('/clients');

            expect(response.status).toBe(500);
            expect(response.body.message).toBe('Error listing clients');
        });
    });

    describe('GET /clients/:id', () => {
        test('should return a client by id', async () => {
            const client = {
                id: 1,
                firstName: 'Maria',
                lastName: 'Cordeiro'
            };

            clientController.findById.mockImplementation((req, res) => {
                res.status(200).json(client);
            });

            const response = await request(app).get('/clients/1');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(client);
            expect(clientController.findById).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when the search fails', async () => {
            const error = new Error('Client not found');
            error.status = 404;

            clientController.findById.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).get('/clients/1');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Client not found');
        });
    });

    describe('PUT /clients/:id', () => {
        test('should update a client and return status 200', async () => {
            const data = {
                firstName: 'João',
                lastName: 'Santos',
                address: 'Rua Grove',
                phoneNumber: '88999999999'
            };

            const updatedClient = {
                id: 1,
                ...data
            };

            clientController.update.mockImplementation((req, res) => {
                res.status(200).json(updatedClient);
            });

            const response = await request(app)
                .put('/clients/1')
                .send(data);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(updatedClient);
            expect(clientController.update).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when the update fails', async () => {
            const error = new Error('Client not found');
            error.status = 404;

            clientController.update.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app)
                .put('/clients/1')
                .send({ firstName: 'Thiago' });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Client not found');
        });
    });

    describe('DELETE /clients/:id', () => {
        test('should delete a client and return status 204', async () => {
            clientController.delete.mockImplementation((req, res) => {
                res.status(204).send();
            });

            const response = await request(app).delete('/clients/1');

            expect(response.status).toBe(204);
            expect(response.text).toBe('');
            expect(clientController.delete).toHaveBeenCalledTimes(1);
        });

        test('should forward the error when delete fails', async () => {
            const error = new Error('Client not found');
            error.status = 404;

            clientController.delete.mockImplementation((req, res, next) => {
                next(error);
            });

            const response = await request(app).delete('/clients/1');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Client not found');
        });
    });
});