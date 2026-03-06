const express = require('express');
const router = express.Router();
const pedidosController = require('../controllers/pedidos.controller');

router.get('/pedidos', pedidosController.listarPedidos);
router.get('/pedidos/:id', pedidosController.buscarPedido);
router.post('/pedidos', pedidosController.criarPedido);
router.put('/pedidos/:id', pedidosController.atualizarStatus);
router.delete('/pedidos/:id', pedidosController.deletarPedido);

module.exports = router;
