const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hola Mundo');
});

const port = process.env.PORT || 3000;

// Arranque sólo si se ejecuta directamente (no en pruebas)
if (require.main === module) {
  app.listen(port, () => console.log(`Servidor escuchando en puerto ${port}`));
}

module.exports = app; // export para pruebas
