const db = require('../db');

// Excluir um usuário
const userIdToDelete = 2;
db.query('DELETE FROM users WHERE id = ?', userIdToDelete,
(error, results) => {
    if (error) {
        console.error('Erro ao excluir o usuário:', error);
    } else {
        console.log('Usuário excluído:', results.affectedRows);
    }
});
