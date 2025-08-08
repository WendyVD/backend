import express from 'express';
import pool from './BD.js';

const app = express();
app.use(express.json());

// Ruta de prueba para ver si conecta a la DB.
app.get('/test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error en la conexión a la base de datos');
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
