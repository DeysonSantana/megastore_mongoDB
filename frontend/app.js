// Configurações Globais
const API_URL = 'http://localhost:3000/api/produtos';
const form = document.getElementById('produtoForm');
const listaContainer = document.getElementById('listaProdutos');
const btnSalvar = document.getElementById('btnSalvar');

// Variável de controle para identificar se estamos editando um produto
let idEdicao = null;

/**
 * 1. Função para carregar produtos (READ)
 * Busca os documentos no MongoDB e renderiza os cards no HTML
 */
async function carregarProdutos() {
    try {
        const response = await fetch(API_URL);
        const produtos = await response.json();
        
        listaContainer.innerHTML = ''; // Limpa a lista antes de renderizar
        
        produtos.forEach(p => {
            const card = document.createElement('div');
            card.className = 'produto-card';
            card.innerHTML = `
                <h3>${p.nome}</h3>
                <p><strong>Preço:</strong> R$ ${p.preco.toFixed(2)}</p>
                <p><strong>Categoria:</strong> ${p.categoria}</p>
                <p><strong>Estoque:</strong> ${p.estoque || 0} un.</p>
                
                <div class="card-actions">
                    <button onclick="prepararEdicao('${p._id}', '${p.nome}', ${p.preco}, '${p.categoria}', ${p.estoque})" class="btn-edit">
                        Editar
                    </button>
                    <button onclick="excluirProduto('${p._id}')" class="btn-delete">
                        Excluir
                    </button>
                </div>
            `;
            listaContainer.appendChild(card);
        });
    } catch (error) {
        console.error("Erro ao carregar produtos:", error);
    }
}

/**
 * 2. Função para preparar a edição (Interface)
 * Preenche o formulário com os dados do produto selecionado
 */
function prepararEdicao(id, nome, preco, categoria, estoque) {
    idEdicao = id; // Armazena o ID do produto que será editado
    document.getElementById('nome').value = nome;
    document.getElementById('preco').value = preco;
    document.getElementById('categoria').value = categoria;
    document.getElementById('estoque').value = estoque || 0;
    
    btnSalvar.innerText = "Atualizar Produto"; // Altera o texto do botão
    window.scrollTo(0, 0); // Sobe a página para o formulário
}

/**
 * 3. Função para Excluir um produto (DELETE)
 * Remove o documento do MongoDB via ID
 */
async function excluirProduto(id) {
    if (confirm("Deseja realmente excluir este produto?")) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                carregarProdutos(); // Recarrega a lista após excluir
            }
        } catch (error) {
            console.error("Erro ao excluir produto:", error);
        }
    }
}

/**
 * 4. Evento de Submit do Formulário (CREATE ou UPDATE)
 * Decide se envia um POST (novo) ou um PUT (edição)
 */
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Monta o objeto com os dados do formulário
    const dadosProduto = {
        nome: document.getElementById('nome').value,
        preco: parseFloat(document.getElementById('preco').value),
        categoria: document.getElementById('categoria').value,
        estoque: parseInt(document.getElementById('estoque').value) || 0
    };

    try {
        let response;

        if (idEdicao) {
            // Se existe idEdicao, usamos o método PUT (UPDATE)[cite: 1, 2]
            response = await fetch(`${API_URL}/${idEdicao}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosProduto)
            });
            
            // Limpa o estado de edição
            idEdicao = null;
            btnSalvar.innerText = "Cadastrar Produto";
        } else {
            // Caso contrário, usamos o método POST (CREATE)[cite: 1, 2]
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosProduto)
            });
        }

        if (response.ok) {
            form.reset();      // Limpa os campos do formulário
            carregarProdutos(); // Atualiza a exibição dos cards
        } else {
            const erro = await response.json();
            alert("Erro na operação: " + erro.mensagem);
        }

    } catch (error) {
        console.error("Erro ao salvar produto:", error);
        alert("Erro de conexão com o servidor.");
    }
});

// Inicialização: carrega os dados assim que a página abre
carregarProdutos();