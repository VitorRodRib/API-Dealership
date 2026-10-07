const clientService = require('../../services/clientService');
const Client = require('../../models/Client');

describe('Client Service', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        test('should create a client', async () => {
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

            jest.spyOn(Client, 'create').mockResolvedValue(client);

            const result = await clientService.create(data);

            expect(Client.create).toHaveBeenCalledWith(data);
            expect(result).toEqual(client); 
        });

        test('should throw an error when creation fails', async () => {
            const data = {
                firstName: 'João',
                lastName: 'Silva',
                address: 'Rua Grove',
                phoneNumber: '88999999999'
            };

            jest.spyOn(Client, 'create').mockRejectedValue(new Error('Database error'));
            
            await expect(clientService.create(data)).rejects.toThrow('Database error');
        });
    });

    describe('findAll', () => {
        test('should return all clients', async () => {
            const clients = [
                {
                    id: 1,
                    firstName: 'João',
                    lastName: 'Silva',
                    address: 'Rua Grove',
                    phoneNumber: '88999999999'
                },
                {
                    id: 2,
                    firstName: 'Maria',
                    lastName: 'Peixoto',
                    address: 'Rua Alameda',
                    phoneNumber: '88988888888'
                }
            ];

            jest.spyOn(Client, 'findAll').mockResolvedValue(clients);

            const result = await clientService.findAll();

            expect(Client.findAll).toHaveBeenCalled();
            expect(result).toEqual(clients);
        });

        test('should return an empty array when there are no clients', async () => {
            jest.spyOn(Client, 'findAll').mockResolvedValue([]);

            const result = await clientService.findAll();

            expect(Client.findAll).toHaveBeenCalled();
            expect(result).toEqual([]);
        });

        test('should throw an error when clients cannot be retrieved', async () => {
            jest.spyOn(Client, 'findAll').mockResolvedValue(null);

            await expect(clientService.findAll).rejects.toThrow('Can not get clients');
        });

        test('should throw an error when findAll fails', async () => {
            jest.spyOn(Client, 'findAll').mockRejectedValue(new Error('Database error'));

            await expect(clientService.findAll).rejects.toThrow('Database error');
        });
    });

    describe('findById', () => {
        test('should return the client', async () => {
            const client = {
                id: 1,
                firstName: 'João',
                lastName: 'Silva',
                address: 'Rua Grove',
                phoneNumber: '88999999999'
            };

            jest.spyOn(Client, 'findByPk').mockResolvedValue(client);

            const result = await clientService.findById(1);

            expect(Client.findByPk).toHaveBeenCalledWith(1);
            expect(result).toEqual(client);
        });

        test('should throw an error when client is not found', async () => {
            jest.spyOn(Client, 'findByPk').mockResolvedValue(null);

            await expect(clientService.findById(1)).rejects.toThrow('Client not found');
        });

        test('should throw an error when findByPk fails', async () => {
            jest.spyOn(Client, 'findByPk').mockRejectedValue(new Error('Database error'));

            await expect(clientService.findById(1)).rejects.toThrow('Database error');
        });
    });

    describe('update', () => {
        test('should update the client', async () => {
            const data = {
                firstName: 'João',
                lastName: 'Santos',
                address: 'Rua Grove',
                phoneNumber: '88999999999'
            };

            const client = {
                id: 1,
                firstName: 'João',
                lastName: 'Silva',
                address: 'Rua Grove',
                phoneNumber: '88999999999',
                update: jest.fn().mockResolvedValue(),
                save: jest.fn().mockResolvedValue()
            };

            jest.spyOn(clientService, 'findById').mockResolvedValue(client);

            const result = await clientService.update(1, data);

            expect(clientService.findById).toHaveBeenCalledWith(1);
            expect(client.update).toHaveBeenCalledWith(data);
            expect(client.save).toHaveBeenCalled();
            expect(result).toEqual(client);
        });

        test('should throw an error when client is not found', async () => {
            jest.spyOn(clientService, 'findById').mockRejectedValue(new Error('Client not found'));

            await expect(clientService.update(1, {})).rejects.toThrow('Client not found');
        });

        test('should throw an error when update fails', async () => {
            const client = {
                update: jest.fn().mockRejectedValue(new Error('Database error')),
                save: jest.fn()
            };

            jest.spyOn(clientService, 'findById').mockResolvedValue(client);

            await expect(clientService.update(1, { firstName: 'João' })).
                rejects.toThrow(new Error('Database error'));

            expect(client.update).toHaveBeenCalledWith({
                firstName: 'João'
            });

            expect(client.save).not.toHaveBeenCalled();
        });

        test('should throw an error when save fails', async () => {
            const client = {
                update: jest.fn().mockResolvedValue(),
                save: jest.fn().mockRejectedValue(new Error('Database error'))
            };

            jest.spyOn(clientService, 'findById').mockResolvedValue(client);

            await expect(clientService.update(1, { firstName: 'João' })).
                rejects.toThrow(new Error('Database error'));

            expect(client.update).toHaveBeenCalledWith({
                firstName: 'João'
            });

            expect(client.save).toHaveBeenCalled(); 
        });
    });

    describe('delete', () => {
        test('should delete the client', async () => {
            const client = {
                id: 1,
                destroy: jest.fn().mockResolvedValue() 
            };

            jest.spyOn(clientService, 'findById').mockResolvedValue(client);

            await clientService.delete(1);

            expect(clientService.findById).toHaveBeenCalledWith(1);
            expect(client.destroy).toHaveBeenCalled();
        });

        test('should throw an error when client is not found', async () => {
            jest.spyOn(clientService, 'findById').mockRejectedValue(new Error('Client not found'));

            await expect(clientService.delete(1)).rejects.toThrow('Client not found');
        });

        test('should throw an error when destroy fails', async () => {
            const client = {
                id: 1,
                destroy: jest.fn().mockRejectedValue(new Error('Database error'))
            };

            jest.spyOn(clientService, 'findById').mockResolvedValue(client);

            await expect(clientService.delete(1)).rejects.toThrow('Database error');
            expect(client.destroy).toHaveBeenCalled();
        });
    });
});