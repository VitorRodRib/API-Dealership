const autoPartService = require('../../services/autoPartService');
const autoPartController = require('../../controllers/autoPartController');

jest.mock('../../services/autoPartService');

describe('Auto Part Controller', () => {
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
        test('should create the auto part and return status 201', async () => {
            const data = {
                description: "Virabrequim",
                handlingLaborRate: 200.00,
                availableStock: 10
            };

            const autoPart = {
                id: 1,
                ...data
            };


            req.body = data;
            autoPartService.create.mockResolvedValue(autoPart);

            await autoPartController.create(req, res, next);

            expect(autoPartService.create).toHaveBeenCalledWith(data);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(autoPart);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when creation fails', async () => {
            const error = new Error('Error when creating auto part');

            autoPartService.create.mockRejectedValue(error);

            await autoPartController.create(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });

    describe('findAll', () => {
        test('should return all auto parts and status 200', async () => {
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

            autoPartService.findAll.mockResolvedValue(autoParts);

            await autoPartController.findAll(req, res, next);

            expect(autoPartService.findAll).toHaveBeenCalledTimes(1);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(autoParts);
            expect(next).not.toHaveBeenCalled();
        });

        test('should return an empty array when there are no auto parts', async () => {
            autoPartService.findAll.mockResolvedValue([]);

            await autoPartController.findAll(req, res, next);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith([]);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when listing auto parts fails', async () => {
            const error = new Error('Error listing auto parts');

            autoPartService.findAll.mockRejectedValue(error);

            await autoPartController.findAll(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });

    describe('findById', () => {
        test('should return the auto part by id and status 200', async () => {
            const autoPart = {
                id: 1,
                description: "Virabrequim",
                handlingLaborRate: 200.00,
                availableStock: 10
            };

            req.params.id = '1';
            autoPartService.findById.mockResolvedValue(autoPart);

            await autoPartController.findById(req, res, next);

            expect(autoPartService.findById).toHaveBeenCalledWith('1');
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(autoPart);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when the search fails', async () => {
            const error = new Error('Auto part not found');

            req.params.id = '1';
            autoPartService.findById.mockRejectedValue(error);

            await autoPartController.findById(req, res, next);

            expect(autoPartService.findById).toHaveBeenCalledWith('1');
            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });

    describe('update', () => {
        test('should update the auto part and return status 200', async () => {
            const data = {
                handlingLaborRate: 110.00,
                availableStock: 25
            };

            const updatedAutoPart = {
                id: 1,
                ...data
            };

            req.params.id = '1';
            req.body = data;

            autoPartService.update.mockResolvedValue(updatedAutoPart);

            await autoPartController.update(req, res, next);

            expect(autoPartService.update).toHaveBeenCalledWith('1', data);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(updatedAutoPart);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when update fails', async () => {
            const error = new Error('Client not found');

            req.params.id = '1';
            autoPartService.update.mockRejectedValue(error);

            await autoPartController.update(req, res, next);

            expect(autoPartService.update).toHaveBeenCalledWith('1', {});
            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });

    describe('delete', () => {
        test('should delete the auto part and return status 204', async () => {
            req.params.id = '1';
            autoPartService.delete.mockResolvedValue(undefined);

            await autoPartController.delete(req, res, next);

            expect(autoPartService.delete).toHaveBeenCalledWith('1');
            expect(res.status).toHaveBeenCalledWith(204);
            expect(res.send).toHaveBeenCalledTimes(1);
            expect(next).not.toHaveBeenCalled();
        });

        test('should forward the error when delete fails', async () => {
            const error = new Error('Client not found');

            req.params.id = '1';
            autoPartService.delete.mockRejectedValue(error);

            await autoPartController.delete(req, res, next);

            expect(autoPartService.delete).toHaveBeenCalledWith('1');
            expect(next).toHaveBeenCalledWith(error);
            expect(res.status).not.toHaveBeenCalled();
        });
    });
});