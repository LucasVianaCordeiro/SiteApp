const favoritos = [];

const lista = document.getElementById('lista-favoritos');
const vazio = document.getElementById('vazio');

function atualizarFavoritos() {
    lista.innerHTML = '';
    favoritos.forEach(function (nome) {
        const li = document.createElement('li');
        li.textContent = nome;
        lista.appendChild(li);
    });
    vazio.style.display = favoritos.length === 0 ? 'block' : 'none';
}

document.querySelectorAll('.btn-fav').forEach(function (botao) {
    botao.addEventListener('click', function () {
        const nome = botao.dataset.nome;
        const posicao = favoritos.indexOf(nome);

        if (posicao === -1) {
            favoritos.push(nome);
            botao.textContent = 'Remover dos favoritos';
            botao.classList.add('ativo');
        } else {
            favoritos.splice(posicao, 1);
            botao.textContent = 'Favoritar';
            botao.classList.remove('ativo');
        }
        atualizarFavoritos();
    });
});

document.getElementById('form-recomendacao').addEventListener('submit', function (evento) {
    evento.preventDefault();
    const nome = document.getElementById('nome-manga').value.trim();
    const mensagem = document.getElementById('mensagem');

    if (nome === '') {
        mensagem.style.color = 'rgb(252, 165, 165)';
        mensagem.textContent = 'Digite o nome do mangá antes de enviar.';
        return;
    }

    mensagem.style.color = 'rgb(134, 239, 172)';
    mensagem.textContent = 'Obrigado! Recebemos a indicação de "' + nome + '".';
    this.reset();
});
