const produtos = [
    'Combo hot-mix – 10 peças',
    'Combo hot-mix – 20 peças',
    'Barca hot-mix – 40 peças',
    'Nigiri – 8 peças',
    'Uramaki de salmão com cream cheese – 8 peças',
    'Hosomaki de salmão – 8 peças',
    'Combo Tradicional – 10 peças',
    'Combo Tradicional – 20 peças',
    'Barca tradicional – 40 peças'
];

const seletorProduto = document.querySelector('#produto');

produtos.forEach((nomeProduto) => {
    const opcao = document.createElement('option');
    opcao.textContent = nomeProduto;
    opcao.value = nomeProduto;

    seletorProduto.appendChild(opcao);
});

const formulario = document.querySelector('.f1');

formulario.addEventListener('submit', () => {
    let contador = localStorage.getItem('contador-avaliacoes');
    contador++;
    localStorage.setItem('contador-avaliacoes', contador);
});

