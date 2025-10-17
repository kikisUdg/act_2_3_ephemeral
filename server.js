const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint raíz
app.get('/', (req, res) => {
  res.type('text').send('Servidor activo desde Heroku (Ambiente efímero listo).');
});

// Endpoint de salud
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Endpoint para review
app.get('/test-review', (req, res) => {
  res.type('text').send('Servidor activo desde Review App ✅ (ambiente efímero).');
});


app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
