

## 🚀 Sobre o Projeto

Este projeto é uma aplicação em JavaScript que foi criado para o organizar sorteios de Amigo Secreto de forma simples e prática. Objetivo deste desafio é praticar os conceitos adquiridos sobre lógica de programação no Oracle Next Education – Geração 9.
Essa aplicação permite:
* Inserir nomes em uma lista de amigos.
* Exibir a lista atualizada dinamicamente na tela.
* Sortear aleatoriamente um amigo da lista.

---
## 💻 Tecnologias Utilizadas

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
---

## 🛠️ Funcionalidades

### `adicionarAmigo()`
- Captura o valor do campo de entrada (`input`).  
- Valida se o valor não está vazio.  
- Adiciona o nome ao array `amigos` com `.push()`.  
- Limpa o campo de entrada.  
- Atualiza a lista exibida.  

### `exibirListaAmigos()`
- Limpa a lista (`innerHTML = ""`).  
- Percorre o array `amigos`.  
- Cria elementos `<li>` para cada amigo e insere na lista.  

### `sortearAmigo()`
- Verifica se o array `amigos` não está vazio.  
- Gera um índice aleatório com `Math.random()` + `Math.floor()`.  
- Seleciona o amigo correspondente.  
- Exibe o resultado na tela.  

---

