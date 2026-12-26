const express = require('express');
const autoPartController = require('../controllers/autoPartController');

const router = express.Router();

router.post('/', autoPartController.create);
router.get('/', autoPartController.findAll);
router.get('/:id', autoPartController.findById);
router.put('/:id', autoPartController.update);
router.delete('/:id', autoPartController.delete);

module.exports = router;