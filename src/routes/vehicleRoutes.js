const express = require('express');
const vehicleController = require('../controllers/vehicleController');

const router = express.Router();

router.post('/', vehicleController.create);
router.get('/', vehicleController.findAll);
router.get('/:id', vehicleController.findById);
router.put('/:id', vehicleController.update);
router.delete('/:id', vehicleController.delete);

module.exports = router;