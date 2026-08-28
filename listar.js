// Endereco da API e token (os mesmos usados no curl)
const API = 'https://infosulst.com.br/univates/web/cliente/';
const TOKEN = 'meu-token-secreto-123';

// GET - busca todos os clientes e monta a tabela
async function listar() {
    const resposta = await fetch(API, {
        headers: { 'Authorization': 'Bearer ' + TOKEN }
    });

    const clientes = await resposta.json();

    let linhas = '';

    for (const cliente of clientes) {
        linhas += '<tr>' +
            '<td>' + cliente.id + '</td>' +
            '<td>' + cliente.nome + '</td>' +
            '<td>' + cliente.email + '</td>' +
            '<td>' + cliente.telefone + '</td>' +
            '</tr>';
    }

    document.getElementById('tabela').innerHTML = linhas;
}

// Ja mostra a lista quando a pagina abre
listar();
