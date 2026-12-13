const autoPartService = require('../../services/autoPartService');
const AutoPart = require('../../models/AutoPart');
const { assertIsGeoJsonLineString } = require('@sequelize/core/_non-semver-use-at-your-own-risk_/geo-json.js');

describe('Auto Part Service', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        test('should create an auto part', async () => {
            const data = {
                description: "Virabrequim",
                handlingLaborRate: 200.00,
                availableStock: 10
            };

            const autoPart = {
                id: 1,
                ...data
            };

            jest.spyOn(AutoPart, 'create').mockResolvedValue(autoPart);

            const result = await autoPartService.create(data);

            expect(AutoPart.create).toHaveBeenCalledWith(data);
            expect(result).toEqual(autoPart);
        });

        test('should throw an error when creation fails', async () => {
            const data = {
                description: "Virabrequim",
                handlingLaborRate: 200.00,
                availableStock: 10
            };

            jest.spyOn(AutoPart, 'create').mockRejectedValue(new Error('Database error'));

            await expect(autoPartService.create(data)).rejects.toThrow('Database error');
        });
    });

    describe('findAll', () => {
        test('should return all auto parts', async () => {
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

            jest.spyOn(AutoPart, 'findAll').mockResolvedValue(autoParts);

            const result = await autoPartService.findAll();

            expect(AutoPart.findAll).toHaveBeenCalled();
            expect(result).toEqual(autoParts);
        });

        test('should return an empty array when there are no auto parts', async () => {
            jest.spyOn(AutoPart, 'findAll').mockResolvedValue([]);

            const result = await autoPartService.findAll();

            expect(AutoPart.findAll).toHaveBeenCalled();
            expect(result).toEqual([]);
        });

        test('should throw an error when auto parts cannot be retrieved', async () => {
            jest.spyOn(AutoPart, 'findAll').mockResolvedValue(null);

            await expect(autoPartService.findAll).rejects.toThrow('Can not get auto parts');
        });

        test('should throw an error when findAll fails', async () => {
            jest.spyOn(AutoPart, 'findAll').mockRejectedValue(new Error('Database error'));

            await expect(autoPartService.findAll).rejects.toThrow('Database error');
        });
    });

    describe('findById', () => {
        test('should return the auto part', async () => {
            const autoPart = {
                id: 1,
                description: "Virabrequim",
                handlingLaborRate: 200.00,
                availableStock: 10
            };

            jest.spyOn(AutoPart, 'findByPk').mockResolvedValue(autoPart);

            const result = await autoPartService.findById(1);

            expect(AutoPart.findByPk).toHaveBeenCalledWith(1);
            expect(result).toEqual(autoPart);
        });

        test('should throw an error when auto part is not found', async () => {
            jest.spyOn(AutoPart, 'findByPk').mockResolvedValue(null);

            await expect(autoPartService.findById(1)).rejects.toThrow('Auto part not found');
        });

        test('should throw an error when findById fails', async () => {
            jest.spyOn(AutoPart, 'findByPk').mockRejectedValue(new Error('Database error'));

            expect(autoPartService.findById(1)).rejects.toThrow('Database error');
        });
    });

    describe('update', () => {
        test('should update the auto part', async () => {
            const data = {
                handlingLaborRate: 110.00,
                availableStock: 25
            };

            const autoPart = {
                id: 1,
                description: "Virabrequim",
                handlingLaborRate: 200.00,
                availableStock: 10,
                update: jest.fn().mockResolvedValue(),
                save: jest.fn().mockResolvedValue()
            };

            jest.spyOn(autoPartService, 'findById').mockResolvedValue(autoPart);

            const result = await autoPartService.update(1, data);

            expect(autoPartService.findById).toHaveBeenCalledWith(1);
            expect(autoPart.update).toHaveBeenCalledWith(data);
            expect(autoPart.save).toHaveBeenCalled();
            expect(result).toEqual(autoPart);
        });

        test('should thrown an error when auto part is not found', async () => {
            jest.spyOn(autoPartService, 'findById').mockRejectedValue(new Error('Auto part not found'));

            await expect(autoPartService.update(1, {})).rejects.toThrow('Auto part not found');
        });

        test('should throw an error when update fails', async () => {
            const autoPart = {
                update: jest.fn().mockRejectedValue(new Error('Database error')),
                save: jest.fn()
            };

            jest.spyOn(autoPartService, 'findById').mockResolvedValue(autoPart);

            await expect(autoPartService.update(1, { availableStock: 4 })).
                rejects.toThrow(new Error('Database error'));

            expect(autoPart.update).toHaveBeenCalledWith({
                availableStock: 4
            });

            expect(autoPart.save).not.toHaveBeenCalled();
        });

        test('should throw an error when save fails', async () => {
            const autoPart = {
                update: jest.fn().mockResolvedValue(),
                save: jest.fn().mockRejectedValue(new Error('Database error'))
            };

            jest.spyOn(autoPartService, 'findById').mockResolvedValue(autoPart);

            await expect(autoPartService.update(1, { availableStock: 4 })).
                rejects.toThrow('Database error');

            expect(autoPart.update).toHaveBeenCalledWith({
                availableStock: 4
            });

            expect(autoPart.save).toHaveBeenCalled();
        });
    });

    describe('delete', () => {
        test('should delete the auto part', async () => {
            const autoPart = {
                id: 1,
                destroy: jest.fn().mockResolvedValue()
            };

            jest.spyOn(autoPartService, 'findById').mockResolvedValue(autoPart);

            await autoPartService.delete(1);

            expect(autoPartService.findById).toHaveBeenCalledWith(1);
            expect(autoPart.destroy).toHaveBeenCalled();
        });

        test('should throw an error when auto part is not found', async () => {
            jest.spyOn(autoPartService, 'findById').mockRejectedValue(new Error('Auto part not found'));

            await expect(autoPartService.delete(1)).rejects.toThrow('Auto part not found');
        });

        test('should throw an error when destroy fails', async () => {
            const autoPart = {
                id: 1,
                destroy: jest.fn().mockRejectedValue(new Error('Database error'))
            };

            jest.spyOn(autoPartService, 'findById').mockResolvedValue(autoPart);

            await expect(autoPartService.delete(1)).rejects.toThrow('Database error');
            expect(autoPart.destroy).toHaveBeenCalled();
        });
    });
});