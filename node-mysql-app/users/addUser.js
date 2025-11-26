const db = require('../db');

// Criar um novo usuário
const newUser = { name: 'John Doe', email: 'johndoe@example.com' };
db.query('INSERT INTO users SET ?', newUser, (error, results) => {
    if (error) {
        console.error('Erro ao criar um novo usuário:', error);
    } else {
        console.log('Novo usuário criado:', results.insertId);
    }
});