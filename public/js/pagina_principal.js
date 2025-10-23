document.addEventListener('DOMContentLoaded', () => {
    const productList = document.querySelector('.lista-produtos');

    if (productList && typeof products !== 'undefined') {
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.classList.add('produto');

            productDiv.innerHTML = `
                <div class="foto-produto">
                    <button class="favorito">
                        <img src="../public/assets/favorito.png" alt="Favoritar">
                    </button>
                    <img src="../public/assets/${product.imagem}" alt="${product.nome}">
                    <button class="btn-comprar">ADICIONAR AO CARRINHO</button>
                </div>
                <div class="info-produto">
                    <p>${product.nome.split(' ')[0].toUpperCase()}</p>
                    <h4>${product.nome}</h4>
                    <h3>R$ ${product.preco.toFixed(2).replace('.', ',')}</h3>
                </div>
            `;
            productList.appendChild(productDiv);
        });
    }
});

