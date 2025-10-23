// Funções para gerir o carrinho de compras

/**
 * Pega o carrinho do localStorage ou retorna um array vazio.
 * @returns {Array} O carrinho de compras.
 */
function getCarrinho() {
    return JSON.parse(localStorage.getItem("carrinhoDeCompras")) || [];
}

/**
 * Salva o estado atual do carrinho no localStorage.
 * @param {Array} carrinho - O array do carrinho a ser salvo.
 */
function salvarCarrinho(carrinho) {
    localStorage.setItem("carrinhoDeCompras", JSON.stringify(carrinho));
}

/**
 * Adiciona um produto ao carrinho ou incrementa sua quantidade.
 * @param {string|number} idProduto - O ID do produto a ser adicionado.
 */
function adicionarAoCarrinho(idProduto) {
    const carrinho = getCarrinho();
    const idProdutoNum = parseInt(idProduto);

    const itemExistente = carrinho.find(item => item.id === idProdutoNum);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({ id: idProdutoNum, quantidade: 1 });
    }

    salvarCarrinho(carrinho);
}

/**
 * Remove um produto completamente do carrinho.
 * @param {string|number} idProduto - O ID do produto a ser removido.
 */
function removerDoCarrinho(idProduto) {
    let carrinho = getCarrinho();
    const idProdutoNum = parseInt(idProduto);
    
    carrinho = carrinho.filter(item => item.id !== idProdutoNum);

    salvarCarrinho(carrinho);
    
    // Recarrega a página do carrinho para mostrar a alteração
    if (window.location.href.includes("carrinho.html")) {
        window.location.reload();
    }
}
