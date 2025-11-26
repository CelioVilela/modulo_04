const db = require('../db');

// Atualizar um usuário
const userId = 1;
const updatedEmail = 'newemail@example.com';
db.query('UPDATE users SET email = ? WHERE id = ?',
[updatedEmail, userId], (error, results) => {
    if (error) {
        console.error('Erro ao atualizar o usuário:', error);
    } else {
        console.log('Usuário atualizado:', results.affectedRows);
    }
});