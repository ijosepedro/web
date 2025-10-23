# Elegancia Store - Loja Virtual

## 📋 Descrição

Elegancia Store é uma loja virtual moderna e funcional desenvolvida com HTML, CSS e JavaScript puro. O projeto apresenta um design elegante e responsivo, com funcionalidades completas de e-commerce.

## ✨ Funcionalidades Implementadas

### 1. Página Principal
- **Hero Section** com imagem de destaque e call-to-action
- **Catálogo de Produtos** com imagens reais e informações detalhadas
- **Sistema de Filtros** por categoria (Novidades, Feminino, Masculino, Acessórios)
- **Barra de Busca** funcional
- **Navegação** intuitiva com menu superior

### 2. Carrinho de Compras (Sidebar)
- **Abertura Automática** ao adicionar produtos
- **Visualização em Tempo Real** dos itens adicionados
- **Controles de Quantidade** (aumentar/diminuir)
- **Remoção de Itens** individual
- **Cálculo Automático** do subtotal e total
- **Badge Numérico** no ícone do carrinho
- **Overlay** com fechamento ao clicar fora
- **Imagens dos Produtos** no carrinho
- **Botão "Finalizar Compra"** com navegação para checkout

### 3. Página de Checkout
- **Formulário Completo** de informações de entrega
  - Nome completo
  - E-mail
  - Telefone
  - CEP
  - Endereço completo (rua, número, bairro, cidade, estado)
- **Métodos de Pagamento**
  - Cartão de Crédito
  - Cartão de Débito
  - PIX
- **Resumo do Pedido** com:
  - Imagens dos produtos
  - Quantidades
  - Preços individuais
  - Subtotal e total
  - Informação de frete grátis
- **Validação de Formulário**
- **Design Responsivo** com layout em duas colunas

### 4. Página de Confirmação
- **Ícone de Sucesso** visual
- **Número do Pedido** gerado automaticamente
- **Detalhes Completos**:
  - Data do pedido
  - Método de pagamento selecionado
  - Endereço de entrega
- **Lista de Itens** com imagens e preços
- **Total do Pedido**
- **Notificação de E-mail** de confirmação
- **Botões de Ação**:
  - Continuar Comprando (volta para a página principal)
  - Ver Meus Pedidos

## 🎨 Design e Estilo

- **Paleta de Cores Consistente**:
  - Primária: Laranja (#f39c12)
  - Secundária: Roxo (#8e44ad)
  - Neutras: Branco, cinza e preto
- **Tipografia Moderna**: Fonte Poppins
- **Layout Responsivo**: Adaptável a diferentes tamanhos de tela
- **Animações Suaves**: Transições e efeitos hover
- **Imagens de Alta Qualidade**: Fotos reais dos produtos

## 📁 Estrutura do Projeto

```
loja_web/
├── views/
│   ├── pagina_principal.html    # Página inicial com catálogo
│   ├── carrinho.html             # Página do carrinho (não utilizada - sidebar)
│   ├── checkout.html             # Página de finalização de compra
│   └── pedido_confirmado.html    # Página de confirmação do pedido
├── public/
│   ├── css/
│   │   ├── estilos.css          # Estilos da página principal
│   │   ├── carrinho.css         # Estilos do carrinho sidebar
│   │   ├── checkout.css         # Estilos da página de checkout
│   │   └── pedido_confirmado.css # Estilos da confirmação
│   ├── js/
│   │   ├── produtos.js          # Dados dos produtos
│   │   ├── carrinho.js          # Lógica do carrinho
│   │   ├── main.js              # Script principal
│   │   ├── checkout.js          # Lógica do checkout
│   │   └── pedido_confirmado.js # Lógica da confirmação
│   └── assets/
│       ├── vestido_azul.jpg     # Vestido Longo Elegance
│       ├── blusa_rosa.jpg       # Blusa Básica de Verão
│       ├── calca_jeans.jpg      # Calça Jeans Skinny
│       └── camisa_branca.jpg    # Camisa Social Masculina
└── README.md                     # Documentação do projeto
```

## 🚀 Como Executar

### Opção 1: Servidor HTTP Python
```bash
cd loja_web
python3 -m http.server 8080
```
Acesse: http://localhost:8080/views/pagina_principal.html

### Opção 2: Live Server (VS Code)
1. Instale a extensão "Live Server" no VS Code
2. Clique com o botão direito em `pagina_principal.html`
3. Selecione "Open with Live Server"

### Opção 3: Abrir Diretamente
Abra o arquivo `views/pagina_principal.html` diretamente no navegador.

## 💾 Armazenamento de Dados

O projeto utiliza **localStorage** do navegador para persistir:
- Itens do carrinho de compras
- Quantidades dos produtos
- Dados do último pedido

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização e responsividade
- **JavaScript (ES6+)**: Lógica e interatividade
- **LocalStorage API**: Persistência de dados
- **Font Awesome**: Ícones
- **Google Fonts**: Tipografia Poppins

## 📱 Responsividade

O projeto é totalmente responsivo e se adapta a:
- 📱 Smartphones (< 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktops (> 1024px)

## ✅ Melhorias Implementadas

1. ✅ **Carrinho Sidebar**: Substituição da página de carrinho por um sidebar lateral funcional
2. ✅ **Abertura Automática**: Carrinho abre automaticamente ao adicionar produtos
3. ✅ **Navegação Funcional**: Botão "Finalizar Compra" redireciona para checkout
4. ✅ **Imagens dos Produtos**: Todas as páginas exibem fotos reais dos itens
5. ✅ **Design Consistente**: Layout e cores uniformes em todas as páginas
6. ✅ **Experiência Completa**: Fluxo de compra do início ao fim

## 🎯 Fluxo de Compra

1. **Navegação**: Cliente visualiza produtos na página principal
2. **Seleção**: Cliente clica em "Comprar" no produto desejado
3. **Carrinho**: Sidebar abre automaticamente mostrando o item
4. **Ajustes**: Cliente pode ajustar quantidades ou remover itens
5. **Checkout**: Cliente clica em "Finalizar Compra"
6. **Formulário**: Cliente preenche dados de entrega e pagamento
7. **Confirmação**: Sistema exibe página de sucesso com detalhes do pedido

## 📝 Observações

- O projeto é um protótipo funcional de front-end
- Não há integração com backend ou gateway de pagamento real
- Os dados são armazenados localmente no navegador
- As validações são básicas (apenas front-end)

## 🎨 Créditos

- **Imagens**: Unsplash (fotos de produtos de moda)
- **Ícones**: Font Awesome
- **Fontes**: Google Fonts (Poppins)

## 📄 Licença

Projeto desenvolvido para fins educacionais e de demonstração.

---

**Desenvolvido com ❤️ por Manus AI**

