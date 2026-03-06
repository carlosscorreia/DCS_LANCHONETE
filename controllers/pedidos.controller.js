const db = require('../database/database');


// LISTAR TODOS OS PEDIDOS
exports.listarPedidos = (req, res) => {
  db.query("SELECT * FROM pedidos", (err, results) => {
    if (err) {
      return res.status(500).json({ erro: err.message });
    }
    res.json(results);
  });
};


// BUSCAR PEDIDO POR ID
exports.buscarPedido = (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM pedidos WHERE id = ?", [id], (err, results) => {
    if (err) {
      return res.status(500).json({ erro: err.message });
    }

    if (results.length === 0) {
      return res.status(404).json({ mensagem: "Pedido não encontrado" });
    }

    res.json(results[0]);
  });
};


// CRIAR NOVO PEDIDO
exports.criarPedido = (req, res) => {
  const { cliente, produto, quantidade, valor_total } = req.body;

  // Validação básica
  if (!cliente || !produto || !quantidade || !valor_total) {
    return res.status(400).json({ mensagem: "Preencha todos os campos!" });
  }

  db.query(
    "INSERT INTO pedidos (cliente, produto, quantidade, valor_total, status) VALUES (?, ?, ?, ?, 'Pendente')",
    [cliente, produto, quantidade, valor_total],
    (err, result) => {
      if (err) {
        return res.status(500).json({ erro: err.message });
      }

      res.status(201).json({
        mensagem: "Pedido criado com sucesso!",
        id: result.insertId
      });
    }
  );
};


// ATUALIZAR STATUS DO PEDIDO
exports.atualizarStatus = (req, res) => {
  const id = req.params.id;
  const { status } = req.body;

  const statusValidos = ['Pendente', 'Em preparo', 'Entregue'];

  if (!statusValidos.includes(status)) {
    return res.status(400).json({ mensagem: "Status inválido! Use: Pendente, Em preparo ou Entregue" });
  }

  db.query(
    "UPDATE pedidos SET status = ? WHERE id = ?",
    [status, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ erro: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ mensagem: "Pedido não encontrado" });
      }

      res.json({ mensagem: "Status atualizado com sucesso!" });
    }
  );
};


// DELETAR PEDIDO
exports.deletarPedido = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM pedidos WHERE id = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ erro: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ mensagem: "Pedido não encontrado" });
    }

    res.json({ mensagem: "Pedido deletado com sucesso!" });
  });
};
