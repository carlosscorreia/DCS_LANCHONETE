CREATE DATABASE lanchonete;
USE lanchonete;

CREATE TABLE pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente VARCHAR(100) NOT NULL,
    produto VARCHAR(100) NOT NULL,
    quantidade INT NOT NULL,
    valor_total DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pendente'
);

--Dados
-- INSERT INTO pedidos (cliente, produto, quantidade, valor_total, status)
-- VALUES ('João', 'X-Burguer', 2, 30.00, 'Pendente');

-- INSERT INTO pedidos (cliente, produto, quantidade, valor_total, status)
-- VALUES ('Ana', 'Frango Frito', 1, 18.50, 'Em preparo');

-- INSERT INTO pedidos (cliente, produto, quantidade, valor_total, status)
-- VALUES ('Lucas', 'Hot Dog', 3, 27.00, 'Entregue');

-- INSERT INTO pedidos (cliente, produto, quantidade, valor_total, status)
-- VALUES ('Maria', 'Milk Shake', 2, 22.00, 'Pendente');

--Consultas
-- SELECT * FROM pedidos;
-- SELECT * FROM pedidos WHERE status = 'Pendente';
-- SELECT * FROM pedidos WHERE status = 'Em preparo';

--Atualizar
-- UPDATE pedidos SET status = 'Em preparo' WHERE id = 1;

--Deletar
-- DELETE FROM pedidos WHERE id = 3;
