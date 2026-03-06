const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const pedidosRoutes = require('./routes/pedidos.routes');

app.use('/api', pedidosRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
