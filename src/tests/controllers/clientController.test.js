const clientService = require('../../services/clientService');
const clientController = require('../../controllers/clientController');

jest.mock('../../services/clientService');

describe('Client Controller', () => {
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
        test('should create a client and return status 201', async () => {
            const data = {
                firstName: "João",
                lastName: "Soares",
                address: "Rua Grove",
                phoneNumber: "88999999999"
            };

            const client = {
                id: 1,
                ...data
            };

            req.body = data;
            clientService.create.mockResolvedValue(client);

            await clientController.create(req, res, next);

            expect(clientService.create).toHaveBeenCalledWith(data);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(client);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when creation fails', async () => {
            const error = new Error('Error when creating client');

            clientService.create.mockRejectedValue(error);

            await clientController.create(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });

    describe('findAll', () => {
        test('should return all clients and status 200', async () => {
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

            clientService.findAll.mockResolvedValue(clients);

            await clientController.findAll(req, res, next);

            expect(clientService.findAll).toHaveBeenCalledTimes(1);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(clients);
            expect(next).not.toHaveBeenCalled();
        });

        test('should return an empty array when there are no clients', async () => {
            clientService.findAll.mockResolvedValue([]);

            await clientController.findAll(req, res, next);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith([]);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when listing clients fails', async () => {
            const error = new Error('Error listing clients');

            clientService.findAll.mockRejectedValue(error);

            await clientController.findAll(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });

    describe('findById', () => {
        test('should return a client by id and status 200', async () => {
            const client = {
                id: 1,
                firstName: 'Maria',
                lastName: 'Cordeiro'
            };

            req.params.id = '1';
            clientService.findById.mockResolvedValue(client);

            await clientController.findById(req, res, next);

            expect(clientService.findById).toHaveBeenCalledWith('1');
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(client);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when the search fails', async () => {
            const error = new Error('Client not found');

            req.params.id = '1';
            clientService.findById.mockRejectedValue(error);

            await clientController.findById(req, res, next);

            expect(clientService.findById).toHaveBeenCalledWith('1');
            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });

    describe('update', () => {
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

            req.params.id = '1';
            req.body = data;

            clientService.update.mockResolvedValue(updatedClient);

            await clientController.update(req, res, next);

            expect(clientService.update).toHaveBeenCalledWith('1', data);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(updatedClient);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when update fails', async () => {
            const error = new Error('Client not found');

            req.params.id = '1';
            clientService.update.mockRejectedValue(error);

            await clientController.update(req, res, next);

            expect(clientService.update).toHaveBeenCalledWith('1', {});
            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });

    describe('delete', () => {
        test('should delete a client and return status 204', async () => {
            req.params.id = '1';
            clientService.delete.mockResolvedValue(undefined);

            await clientController.delete(req, res, next);

            expect(clientService.delete).toHaveBeenCalledWith('1');
            expect(res.status).toHaveBeenCalledWith(204);
            expect(res.send).toHaveBeenCalledTimes(1);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when delete fails', async () => {
            const error = new Error('Client not found');

            req.params.id = '1';
            clientService.delete.mockRejectedValue(error);

            await clientController.delete(req, res, next);

            expect(clientService.delete).toHaveBeenCalledWith('1');
            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });
});