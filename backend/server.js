// backend/server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors()); // permitir requests desde el frontend

app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola desde el backend en Node.js 🚀' });
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
