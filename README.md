📦 Project Array
Um exercício prático de criação e manipulação de arrays em JavaScript, com foco em renderizar listas de produtos dinamicamente no navegador.

<img src="./img/Frontside.png">

🚀 Objetivo
O projeto demonstra:

Como estruturar arrays de objetos em JavaScript.

Como percorrer arrays com forEach e filter.

Como renderizar elementos HTML dinamicamente.

Como aplicar filtros (ex.: produtos veganos).


📂 Estrutura do Projeto
```
project-array/
│── index.html       # Página principal
│── styles.css       # Estilos básicos
│── scripts.js       # Funções de renderização e filtros
│── products.js      # Array de produtos
│── img/             # Imagens dos produtos
```

🛠️ Como rodar

Clone o repositório:


git clone https://github.com/ericcarvalho/project-array.git

Abra o arquivo index.html no navegador.

A lista de produtos será exibida dinamicamente.

📜 Exemplo de Array (products.js)

```
const menuOptions = [
  { name: "Hambúrguer", price: 25.00, src: "img/burger.png", vegan: false },
  { name: "Salada", price: 18.00, src: "img/salad.png", vegan: true },
  { name: "Suco", price: 8.00, src: "img/juice.png", vegan: true }
];
```
Cada produto tem:

name: nome do item

price: preço

src: caminho da imagem

vegan: booleano indicando se é vegano

📜 Funções principais (scripts.js)
Mostrar todos os produtos

function showAll(productsArray = menuOptions) {
  let myLi = '';
  productsArray.forEach((item) => {
    myLi += `
      <li>
        <img src="${item.src}" alt="${item.name}" width="100">
        <p>${item.name}</p>
        <p>R$ ${item.price.toFixed(2)}</p>
      </li>`;
  });
  list.innerHTML = myLi;
}
Filtrar produtos veganos
javascript
function filterVegan() {
  const veganOptions = menuOptions.filter(item => item.vegan);
  showAll(veganOptions);
}

🎯 Como usar

Mostrar todos os produtos:

javascript
showAll();
Mostrar apenas veganos:

filterVegan();
💡 Próximos passos
Criar filtros por preço (ex.: abaixo de R$20).

Criar filtros por categoria (bebidas, sobremesas, etc.).

Adicionar event listeners em botões para chamar showAll e filterVegan.


📖 Aprendizado
Este projeto é um ótimo exercício para:

Entender manipulação de arrays (forEach, filter).

Trabalhar com funções reutilizáveis.

Renderizar conteúdo dinâmico no DOM.