const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');
const validateCar = require('../middlewares/validateCar');

// GET - Listar todos os carros
router.get('/cars', carController.fetchAllCars);

// GET - Listar carros por id
router.get('/cars/:id', carController.fetchCarById);

// POST - Criar um carro
router.post('/cars', validateCar, carController.addNewCar);

// PUT - Atualizar um carro
router.put('/cars/:id', validateCar, carController.modifyCar);

// DELETE - Deletar um carro
router.delete('/cars/:id', carController.removeCar);

module.exports = router;
