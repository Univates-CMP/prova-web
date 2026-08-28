// Endereco da API e token (os mesmos usados no curl)
const API = 'https://infosulst.com.br/univates/web/cliente/';
const TOKEN = 'meu-token-secreto-123';

// POST - envia um cliente novo
async function cadastrar() {
    const cliente = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value
    };

    const resposta = await fetch(API, {
        method: 'POST',
        headers: {
            'Authorization': 'Bearer ' + TOKEN,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(cliente)
    });

    const dados = await resposta.json();

    document.getElementById('mensagem').textContent = dados.mensagem || dados.erro;
}
