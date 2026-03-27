const db = require('../config/mysql');
const Car = require('../models/carModel');

// Listar
async function getAllCars() {
    try {
        const [rows] = await db.query('SELECT * FROM cars');
        return { success: true, data: rows.map(row => new Car(row.id, row.modelo, row.marca, row.ano)) };
    } catch (error) {
        return { success: false, error: 'Erro ao listar carros: ' + error.message };
    }
}

// Buscar por id
async function getCarById(id) {
    try {
        const [rows] = await db.query('SELECT * FROM cars WHERE id = ?', [id]);
        if (!rows[0]) return { success: false, error: 'Carro não encontrado.' };
        const row = rows[0];
        return { success: true, data: new Car(row.id, row.modelo, row.marca, row.ano) };
    } catch (error) {
        return { success: false, error: 'Erro ao buscar carro por ID: ' + error.message };
    }
}

// Criar
async function createCar(car) {
    try {
        const [result] = await db.query('INSERT INTO cars (modelo, marca, ano) VALUES (?, ?, ?)', [car.modelo, car.marca, car.ano]);
        return { success: true, data: new Car(result.insertId, car.modelo, car.marca, car.ano) };
    } catch (error) {
        return { success: false, error: 'Erro ao criar carro: ' + error.message };
    }
}

// Atualizar
async function updateCar(id, car) {
    try {
        const [result] = await db.query('UPDATE cars SET modelo = ?, marca = ?, ano = ? WHERE id = ?', [car.modelo, car.marca, car.ano, id]);
        if (result.affectedRows === 0) return { success: false, error: 'Carro não encontrado para atualização.' };
        return { success: true, data: new Car(id, car.modelo, car.marca, car.ano) };
    } catch (error) {
        return { success: false, error: 'Erro ao atualizar carro: ' + error.message };
    }
}

// Deletar
async function deleteCar(id) {
    try {
        const [result] = await db.query('DELETE FROM cars WHERE id = ?', [id]);
        if (result.affectedRows === 0) return { success: false, error: 'Carro não encontrado para exclusão.' };
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Erro ao deletar carro: ' + error.message };
    }
}

module.exports = { getAllCars, getCarById, createCar, updateCar, deleteCar };
    