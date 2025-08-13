//Array para guardar os nomes que serão digitados
let amigos  = [];

//Função para adicionar amigo 
function adicionarAmigo(){
    let nome  = document.getElementById('amigo').value;

    if (nome.trim() !== ""){
        amigos.push(nome);
        document.getElementById('amigo').value = '';
        exibirListaAmigos();
    } else {
        alert('Por favor, insira um nome');
    }
}

//Função para exibir a lista de amigos
function exibirListaAmigos(){
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML ='';

amigos.forEach(function(amigo){
    let participante = document.createElement('li');
    participante.textContent = amigo;
    lista.appendChild(participante);
});
}

sortearAmigo();

// Função sortear amigos

function sortearAmigo(){

    // Validação que se a lista não está vazia para realizar o sorteio
    if (amigos.length === 0) {
        return;
    } 

    // Faz o sorteio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let sorteado = amigos[indiceAleatorio];


    // Exibe o resultado do sorteio na tela
   document.getElementById('resultado').innerHTML = sorteado;
};

