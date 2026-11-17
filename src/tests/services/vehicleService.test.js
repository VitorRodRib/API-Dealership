const Vehicle = require('../../models/Vehicle');
const Client = require('../../models/Client');
const vehicleService = require('../../services/vehicleService');

jest.mock('../../models/Vehicle');
jest.mock('../../models/Client');

describe('Vehicle Service', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('create', () => {
        test('should create a vehicle when client exists', async () => {
            const data = {
                purchaseDate: '2026-01-01',
                clientId: 1
            };

            const client = { id: 1 };
            const vehicle = {
                id: 1,
                ...data
            };

            Client.findByPk.mockResolvedValue(client);
            Vehicle.create.mockResolvedValue(vehicle);

            const result = await vehicleService.create(data);

            expect(Client.findByPk).toHaveBeenCalledWith(data.clientId);
            expect(Vehicle.create).toHaveBeenCalledWith(data);
            expect(result).toEqual(vehicle);
        });

        test('should throw an error when client does not exist', async () => {
            const data = { clientId: 1 };

            Client.findByPk.mockResolvedValue(null);

            await expect(vehicleService.create(data))
                .rejects.toThrow('Client not found');

            expect(Vehicle.create).not.toHaveBeenCalled();
        });
    });

    describe('findAll', () => {
        it('should return all vehicles', async () => {
            const vehicles = [
                { id: 1 },
                { id: 2 }
            ];

            Vehicle.findAll.mockResolvedValue(vehicles);

            const result = await vehicleService.findAll();

            expect(Vehicle.findAll).toHaveBeenCalled();
            expect(result).toEqual(vehicles);
        });

        test('should return an empty array when there are no vehicles', async () => {
            Vehicle.findAll.mockResolvedValue([]);

            const result = await vehicleService.findAll();

            expect(result).toEqual([]);
        });
    });

    describe('findById', () => {
        test('should return a vehicle when it exists', async () => {
            const vehicle = { id: 1 };

            Vehicle.findByPk.mockResolvedValue(vehicle);

            const result = await vehicleService.findById(1);

            expect(Vehicle.findByPk).toHaveBeenCalledWith(1);
            expect(result).toEqual(vehicle);
        });

        test('should throw an error when vehicle does not exist', async () => {
            Vehicle.findByPk.mockResolvedValue(null);

            await expect(vehicleService.findById(1)).rejects.toThrow('Vehicle not found');
        });
    });

    describe('update', () => {
        test('should update a vehicle when it exists', async () => {
            const data = {
                purchaseDate: '2026-02-01'
            };

            const vehicle = {
                id: 1,
                update: jest.fn().mockResolvedValue(),
                save: jest.fn().mockResolvedValue()
            };

            Vehicle.findByPk.mockResolvedValue(vehicle);

            const result = await vehicleService.update(1, data);

            expect(Vehicle.findByPk).toHaveBeenCalledWith(1);
            expect(vehicle.update).toHaveBeenCalledWith(data);
            expect(vehicle.save).toHaveBeenCalled();
            expect(result).toBe(vehicle);
        });

        test('should update a vehicle when the new client exists', async () => {
            const data = { clientId: 2 };

            const vehicle = {
                id: 1,
                update: jest.fn().mockResolvedValue(),
                save: jest.fn().mockResolvedValue()
            };

            Vehicle.findByPk.mockResolvedValue(vehicle);
            Client.findByPk.mockResolvedValue({ id: 2 });

            await vehicleService.update(1, data);

            expect(Client.findByPk).toHaveBeenCalledWith(2);
            expect(vehicle.update).toHaveBeenCalledWith(data);
            expect(vehicle.save).toHaveBeenCalled();
        });

        test('should throw an error when the new client does not exist', async () => {
            const data = { clientId: 2 };

            const vehicle = {
                id: 1,
                update: jest.fn(),
                save: jest.fn()
            };

            Vehicle.findByPk.mockResolvedValue(vehicle);
            Client.findByPk.mockResolvedValue(null);

            await expect(vehicleService.update(1, data))
                .rejects.toThrow('Client not found');

            expect(vehicle.update).not.toHaveBeenCalled();
            expect(vehicle.save).not.toHaveBeenCalled();
        });

        test('should throw an error when vehicle does not exist', async () => {
            Vehicle.findByPk.mockResolvedValue(null);

            await expect(vehicleService.update(1, { clientId: 2 }))
                .rejects.toThrow('Vehicle not found');

            expect(Client.findByPk).not.toHaveBeenCalled();
        });
    });

    describe('delete', () => {
        test('should delete a vehicle when it exists', async () => {
            const vehicle = {
                id: 1,
                destroy: jest.fn().mockResolvedValue()
            };

            Vehicle.findByPk.mockResolvedValue(vehicle);

            await vehicleService.delete(1);

            expect(Vehicle.findByPk).toHaveBeenCalledWith(1);
            expect(vehicle.destroy).toHaveBeenCalled();
        });

        test('should throw an error when vehicle does not exist', async () => {
            Vehicle.findByPk.mockResolvedValue(null);

            await expect(vehicleService.delete(1))
                .rejects.toThrow('Vehicle not found');
        });
    });
});
