const db = require('../db');

// Ler todos os usuários
db.query('SELECT * FROM users', (error, results) => {
    if (error) {
        console.error('Erro ao recuperar os usuários:', error);
    } else {
        console.log('Usuários:', results);
    }
});