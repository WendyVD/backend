import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config(); 
const { Pool } = pkg;

//pool de conexión
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export default pool;
