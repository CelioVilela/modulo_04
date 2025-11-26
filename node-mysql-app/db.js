require('dotenv').config();
const mysql = require('mysql');
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
  	user: process.env.DB_USER,
  	password: process.env.DB_PASSWORD,
  	database: process.env.DB_NAME,
});
connection.connect((error) => {
    if (error) {
        console.error('Erro ao conectar ao banco de dados:', error);
    } else {
        console.log('Conectado ao banco de dados!');
    }
    connection.end();
});
module.exports = connection;


/*
//Verificar se as variáveis estão sendo carregadas:
console.log('Configuração do banco:', {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

//testar a conexão:
connection.query('SHOW TABLES', (err, results) => {
  if (err) {
    console.error('Erro ao executar consulta:', err);
  } else {
    console.log('Tabelas no banco de dados:', results);
  }
});*/