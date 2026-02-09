const sql = require('mssql'); //import


//Variables de entorno
const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  server: process.env.DB_SERVER,
  port: Number(process.env.DB_PORT),
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

const pool = new sql.ConnectionPool(dbConfig); // creo un pool de conexiones

pool.connect()
  .then(() => console.log('Conectado a SQL Server'))
  .catch(err => console.error('Error DB:', err.message)); //mensaje de error

module.exports = pool; //importo el pool para los demas archivos
