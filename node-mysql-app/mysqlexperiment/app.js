const express = require("express");
const app = express();
const mysql = require('mysql');

// Cria um pool de conexões (melhor que createConnection)
const pool = mysql.createPool({
    connectionLimit: 100,
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'node_mysql_app'
});

// Rota principal
app.get("/", (req, res) => {
    pool.query('SELECT * FROM users LIMIT 1', (err, rows) => {
        if (err) {
            console.error('Erro na query:', err);
            return res.status(500).send('Erro no servidor');
        }
        console.log('Dados da tabela users:', rows);
        res.json(rows); // envia resposta para o cliente
    });
});

// Sobe o servidor
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});


// CREATE - POST /users
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({ id: result.insertId, name, email });
    });
});

// READ - GET /users
app.get('/users', (req, res) => {
    pool.query('SELECT * FROM users', (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});

// READ ONE - GET /users/:id
app.get('/users/:id', (req, res) => {
    pool.query('SELECT * FROM users WHERE id = ?', [req.params.id], (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        if (rows.length === 0) return res.status(404).json({ message: 'Usuário não encontrado' });
        res.json(rows[0]);
    });
});

// UPDATE - PUT /users/:id
app.put('/users/:id', (req, res) => {
    const { name, email } = req.body;
    pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: 'Usuário atualizado com sucesso' });
    });
});

// DELETE - DELETE /users/:id
app.delete('/users/:id', (req, res) => {
    pool.query('DELETE FROM users WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: 'Usuário removido com sucesso' });
    });
});


// cd "/mnt/c/Users/celio/OneDrive/Documentos/Back-End JS/node-mysql-app/mysqlexperiment"
