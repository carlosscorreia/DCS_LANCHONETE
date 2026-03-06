// Endereço da API backend
const api = "http://localhost:3000/api/pedidos";


// ===============================
// FUNÇÃO PARA CADASTRAR PEDIDO
// ===============================
function cadastrarPedido() {
    const cliente = document.getElementById("cliente").value;
    const produto = document.getElementById("produto").value;
    const quantidade = document.getElementById("quantidade").value;
    const valor_total = document.getElementById("valor_total").value;

    if (!cliente || !produto || !quantidade || !valor_total) {
        alert("Preencha todos os campos!");
        return;
    }

    fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cliente, produto, quantidade, valor_total })
    })
    .then(res => res.json())
    .then(() => {
        listarPedidos();
        limparCampos();
    });
}


// ===============================
// FUNÇÃO PARA LISTAR PEDIDOS
// ===============================
function listarPedidos() {
    fetch(api)
    .then(res => res.json())
    .then(pedidos => {
        const tabela = document.getElementById("tabelaPedidos");
        tabela.innerHTML = "";

        pedidos.forEach(pedido => {

            // Define a classe de cor do status
            let classeStatus = "";
            if (pedido.status === "Pendente") classeStatus = "status-pendente";
            else if (pedido.status === "Em preparo") classeStatus = "status-preparo";
            else if (pedido.status === "Entregue") classeStatus = "status-entregue";

            tabela.innerHTML += `
                <tr>
                    <td>${pedido.id}</td>
                    <td>${pedido.cliente}</td>
                    <td>${pedido.produto}</td>
                    <td>${pedido.quantidade}</td>
                    <td>R$ ${parseFloat(pedido.valor_total).toFixed(2)}</td>
                    <td><span class="${classeStatus}">${pedido.status}</span></td>
                    <td>
                        <select onchange="atualizarStatus(${pedido.id}, this.value)">
                            <option value="">-- Alterar status --</option>
                            <option value="Pendente">Pendente</option>
                            <option value="Em preparo">Em preparo</option>
                            <option value="Entregue">Entregue</option>
                        </select>
                        <button class="btn-excluir" onclick="deletarPedido(${pedido.id})">
                            Excluir
                        </button>
                    </td>
                </tr>
            `;
        });
    });
}


// ===============================
// FUNÇÃO PARA ATUALIZAR STATUS
// ===============================
function atualizarStatus(id, status) {
    if (!status) return; // Ignora se selecionou "-- Alterar status --"

    fetch(`${api}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
    })
    .then(res => res.json())
    .then(() => {
        listarPedidos();
    });
}


// ===============================
// FUNÇÃO PARA DELETAR PEDIDO
// ===============================
function deletarPedido(id) {
    if (!confirm("Tem certeza que deseja excluir este pedido?")) return;

    fetch(`${api}/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        listarPedidos();
    });
}


// ===============================
// FUNÇÃO PARA LIMPAR OS CAMPOS
// ===============================
function limparCampos() {
    document.getElementById("cliente").value = "";
    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor_total").value = "";
}


// Carrega a lista ao abrir a página
listarPedidos();
