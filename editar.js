// Endereco da API e token (os mesmos usados no curl)
const API = 'https://infosulst.com.br/univates/web/cliente/';
const TOKEN = 'meu-token-secreto-123';

// GET com ?id= - traz os dados atuais para dentro dos campos
async function carregar() {
    const id = document.getElementById('id').value;

    const resposta = await fetch(API + '?id=' + id, {
        headers: { 'Authorization': 'Bearer ' + TOKEN }
    });

    const cliente = await resposta.json();

    if (cliente.erro) {
        document.getElementById('mensagem').textContent = cliente.erro;
        return;
    }

    document.getElementById('nome').value = cliente.nome;
    document.getElementById('email').value = cliente.email;
    document.getElementById('telefone').value = cliente.telefone;

    document.getElementById('mensagem').textContent = 'Dados carregados.';
}

// PUT - salva as alteracoes
async function salvar() {
    const id = document.getElementById('id').value;

    const cliente = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value
    };

    const resposta = await fetch(API + '?id=' + id, {
        method: 'PUT',
        headers: {
            'Authorization': 'Bearer ' + TOKEN,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(cliente)
    });

    const dados = await resposta.json();

    document.getElementById('mensagem').textContent = dados.mensagem || dados.erro;
}
