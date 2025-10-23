document.addEventListener('DOMContentLoaded', () => {
    // Referências aos elementos do DOM
    const cartIconLink = document.getElementById('carrinho-link');
    const sidecart = document.getElementById('sidecart');
    const overlay = document.getElementById('sidecart-overlay');
    const closeBtn = document.getElementById('close-cart-btn');

    // Função para abrir o carrinho
    function openCart() {
        updateCartView(); // Atualiza o conteúdo sempre que o carrinho é aberto
        sidecart.classList.add('open');
        overlay.classList.add('open');
    }

    // Função para fechar o carrinho
    function closeCart() {
        sidecart.classList.remove('open');
        overlay.classList.remove('open');
    }
    
    // Adiciona os eventos de clique para abrir e fechar
    if(cartIconLink) cartIconLink.addEventListener('click', (e) => { e.preventDefault(); openCart(); });
    if(closeBtn) closeBtn.addEventListener('click', closeCart);
    if(overlay) overlay.addEventListener('click', closeCart);

    // Esta função global atualiza a visualização do carrinho com os itens do localStorage
    window.updateCartView = function() {
        const itemsContainer = document.getElementById('sidecart-items');
        const totalContainer = document.getElementById('sidecart-total');
        const checkoutBtn = document.getElementById('sidecart-checkout-btn');
        
        const carrinho = getCarrinho(); // Função do seu ficheiro carrinho.js
        let total = 0;
        itemsContainer.innerHTML = ''; // Limpa o carrinho antes de preencher

        if (carrinho.length === 0) {
            itemsContainer.innerHTML = '<p>O seu carrinho está vazio.</p>';
            if(checkoutBtn) checkoutBtn.style.display = 'none';
        } else {;
            carrinho.forEach(item => {
                const produtoInfo = produtos.find(p => p.id === item.id); // 'produtos' vem de produtos.js
                if (produtoInfo) {
                    total += produtoInfo.preco * item.quantidade;
                    itemsContainer.innerHTML += `
                        <div class="sidecart-item">
                            <img src="../public/assets/${produtoInfo.imagem}" alt="${produtoInfo.nome}">
                            <div class="sidecart-item-info">
                                <h4>${produtoInfo.nome}</h4>
                                <p>Qtd: ${item.quantidade}</p>
                                <strong>R$ ${(produtoInfo.preco * item.quantidade).toFixed(2).replace('.', ',')}</strong>
                            </div>
                            <button class="btn-remover-item" data-id-produto="${item.id}">&times;</button>
                        </div>`;
                }
            });
            if(checkoutBtn) checkoutBtn.style.display = 'block';
        }

        totalContainer.innerHTML = `<strong>Subtotal:</strong> R$ ${total.toFixed(2).replace('.', ',')}`;

        // Adiciona funcionalidade aos novos botões de remover
        itemsContainer.querySelectorAll('.btn-remover-item').forEach(button => {
            button.addEventListener('click', (event) => {
                removerDoCarrinho(event.target.dataset.idProduto); // Função do seu ficheiro carrinho.js
                updateCartView(); // Atualiza a visualização imediatamente
            });
        });
    };

    // "Intercepta" a função original de adicionar ao carrinho para abrir o painel
    const originalAdicionar = window.adicionarAoCarrinho;
    window.adicionarAoCarrinho = function(idProduto) {
        originalAdicionar(idProduto); // Chama a função original para adicionar ao localStorage
        openCart(); // Abre o painel do carrinho
    };
});