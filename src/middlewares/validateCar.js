function validateCar(req, res, next) {
    const { modelo, marca, ano } = req.body;

    const errors = [];

    if (!modelo || typeof modelo !== 'string' || modelo.trim().length === 0) {
        errors.push('Modelo é obrigatório e deve ser uma string não vazia.');
    }

    if (!marca || typeof marca !== 'string' || marca.trim().length === 0) {
        errors.push('Marca é obrigatória e deve ser uma string não vazia.');
    }

    if (!ano || typeof ano !== 'number' || ano < 1886 || ano > new Date().getFullYear() + 1) {
        errors.push('Ano é obrigatório e deve ser um número válido entre 1886 e o ano atual + 1.');
    }

    if (errors.length > 0) {
        return res.status(400).json({ error: 'Dados inválidos.', details: errors });
    }

    next();
}

module.exports = validateCar;
