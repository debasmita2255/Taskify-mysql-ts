const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const checkConnection = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Connected to MySQL database");
  } catch (error) {
    console.error("Not connected to MySQL database:", error.code || error.message);
  }
};

checkConnection();

module.exports = pool;
