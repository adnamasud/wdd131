const produtos = document.querySelectorAll('.produto');

const carrinho = [];

produtos.forEach((produto) => {
    const botaoDiminuir = produto.querySelector('.diminuir');
    const quantidade = produto.querySelector('.quantidade');
    const botaoAumentar = produto.querySelector('.aumentar');
    const botaoCarrinho = produto.querySelector('.add-carrinho');
    botaoAumentar.addEventListener('click', () => {
        let valorAtual = Number(quantidade.textContent);
        quantidade.textContent = valorAtual + 1;
    });
    botaoDiminuir.addEventListener('click', () => {
        let valorAtual = Number(quantidade.textContent);

        if (valorAtual > 0) {
            quantidade.textContent = valorAtual - 1;
        }
    });
    botaoCarrinho.addEventListener('click', () => {
        const quantidadeEscolhida = Number(quantidade.textContent);

        if (quantidadeEscolhida === 0) {
            alert('Escolha uma quantidade antes de adicionar ao carrinho.');
            return;
        }

        const id = produto.dataset.id;
        const nome = produto.querySelector('h4').textContent;
        const precoTexto = produto.querySelector('.preco').textContent;
        const preco = Number(precoTexto.replace('R$', '').replace(',', '.').trim());

        const item = {
            id,
            nome,
            preco,
            quantidade: quantidadeEscolhida
        };

        carrinho.push(item);

        console.log(carrinho);
    });

});