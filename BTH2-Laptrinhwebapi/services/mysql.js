import mysql from "mysql2/promise";
import "dotenv/config";

const connectionOptions = process.env.MYSQL_URI ?? {
  host: process.env.MYSQL_HOST || "localhost",
  port: process.env.MYSQL_PORT || 3306,
  user: process.env.MYSQL_USERNAME || "root",
  password: process.env.MYSQL_PASSWORD || "1234",
  database: process.env.MYSQL_DBNAME || "10123046"
};

export const pool = mysql.createPool(connectionOptions);

console.log("MySQL pool initialized");

/**
 * Connect to mysql server
 * @returns {Promise<import('mysql2/promise').Connection>}
 */
export default async () => {
  try {
    const connection = await mysql.createConnection(connectionOptions);
    console.log("MySQL connected successfully");
    return connection;
  } catch (err) {
    console.error("MySQL connection error:", err);
    throw err;
  }
};