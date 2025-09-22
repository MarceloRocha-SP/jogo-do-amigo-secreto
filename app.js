let listaDeAmigos = [];

function adicionarAmigo() {
    let input = document.getElementById('amigo');
    let nome = input.value.trim();

    if (nome === "") {
        alert("Digite um nome válido!");
        return;
    }

    if (listaDeAmigos.includes(nome)) {
        alert("Esse nome já foi adicionado!");
        return;
    }

    listaDeAmigos.push(nome);

    exibirListaAmigos();
    input.value = "";
    input.focus();
}

function exibirListaAmigos() {
    let ul = document.getElementById('listaAmigos');
    ul.innerHTML = "";

    listaDeAmigos.forEach((amigo) => {
        let li = document.createElement('li');
        li.textContent = amigo;
        ul.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaDeAmigos.length < 2) {
        alert("Adicione pelo menos 2 amigos para sortear!");
        return;
    }

    let sorteio = [...listaDeAmigos];
    let resultado = [];

    sorteio = embaralhar(sorteio);

    for (let i = 0; i < listaDeAmigos.length; i++) {
        if (listaDeAmigos[i] === sorteio[i]) {
            return sortearAmigo();
        }
        resultado.push(`${listaDeAmigos[i]} → ${sorteio[i]}`);
    }

    let ulResultado = document.getElementById('resultado');
    ulResultado.innerHTML = "";
    resultado.forEach(par => {
        let li = document.createElement('li');
        li.textContent = par;
        ulResultado.appendChild(li);
    });
}

function embaralhar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lista[i], lista[j]] = [lista[j], lista[i]];
    }
    return lista;
}
