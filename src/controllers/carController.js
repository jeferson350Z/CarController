const carRepository = require('../repositories/carRepository');

// Listar carros
async function fetchAllCars(req, res) {
    const result = await carRepository.getAllCars();
    if (!result.success) {
        console.error('Erro ao listar carros:', result.error);
        return res.status(500).json({ message: 'Erro interno do servidor ao listar carros. Tente novamente mais tarde.' });
    }
    res.json(result.data);
}

// Buscar carro por ID
async function fetchCarById(req, res) {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID do carro deve ser um número válido.' });
    }
    const result = await carRepository.getCarById(id);
    if (!result.success) {
        if (result.error.includes('não encontrado')) {
            return res.status(404).json({ message: result.error });
        }
        console.error('Erro ao buscar carro por ID:', result.error);
        return res.status(500).json({ message: 'Erro interno do servidor ao buscar carro. Tente novamente mais tarde.' });
    }
    res.json(result.data);
}

// Criar novo carro
async function addNewCar(req, res) {
    const result = await carRepository.createCar(req.body);
    if (!result.success) {
        console.error('Erro ao criar carro:', result.error);
        return res.status(500).json({ message: 'Erro interno do servidor ao criar carro. Verifique os dados enviados.' });
    }
    res.status(201).json(result.data);
}

// Atualizar carro existente
async function modifyCar(req, res) {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID do carro deve ser um número válido.' });
    }
    const result = await carRepository.updateCar(id, req.body);
    if (!result.success) {
        if (result.error.includes('não encontrado')) {
            return res.status(404).json({ message: result.error });
        }
        console.error('Erro ao atualizar carro:', result.error);
        return res.status(500).json({ message: 'Erro interno do servidor ao atualizar carro. Tente novamente mais tarde.' });
    }
    res.json(result.data);
}

// Deletar carro
async function removeCar(req, res) {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID do carro deve ser um número válido.' });
    }
    const result = await carRepository.deleteCar(id);
    if (!result.success) {
        if (result.error.includes('não encontrado')) {
            return res.status(404).json({ message: result.error });
        }
        console.error('Erro ao deletar carro:', result.error);
        return res.status(500).json({ message: 'Erro interno do servidor ao deletar carro. Tente novamente mais tarde.' });
    }
    res.status(204).send();
}

module.exports = { fetchAllCars, fetchCarById, addNewCar, modifyCar, removeCar };