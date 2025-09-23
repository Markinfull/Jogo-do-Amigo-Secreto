// Array para armazenar os amigos
let amigos = [];
let sorteados = [];

function adicionarAmigo() {
    const inputAmigo = document.getElementById('amigo');
    const nome = inputAmigo.value.trim();

    if (nome === '') {
        alert('Por favor, insira um nome!');
        return;
    }

    if (amigos.includes(nome)) {
        alert('Esse nome já foi adicionado 😢, tente novamente com outro nome!');
        inputAmigo.value = '';
        return;
    }

    amigos.push(nome);
    atualizarLista();
    inputAmigo.value = '';
}

function atualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    amigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    
    });

}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para sortear!');
        return;
    }

    if (sorteados.length === amigos.length) {
        alert("Todos já foram sorteados! Reiniciando a lista 🎉");
        sorteados = [];
    }

    let indice;
    do {
        indice = Math.floor(Math.random() * amigos.length);
    } while (sorteados.includes(indice));

    sorteados.push(indice);

    const sorteado = amigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 Seu amigo secreto é: <strong>${sorteado}</strong></li>`;
}


