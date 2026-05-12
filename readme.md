
---

# 📦 Documentação: MegaStore Inventory Manager

## 1. Visão Geral do Projeto

O **MegaStore Inventory Manager** é uma aplicação Full-Stack desenvolvida para a Unidade Curricular (UC) 14 do curso técnico de Desenvolvimento de Sistemas. O objetivo central é gerenciar o inventário de um marketplace de forma dinâmica, utilizando a flexibilidade do banco de dados **NoSQL MongoDB**. A aplicação permite o gerenciamento completo (**CRUD**) de produtos que possuem atributos variados (como livros, eletrônicos e vestuário) sem a necessidade de uma estrutura de tabelas rígida e pré-definida.

---

## 2. Arquitetura do Sistema

A aplicação utiliza o modelo **Cliente-Servidor** com a stack JavaScript integrada de ponta a ponta:

* **Frontend**: Interface construída com HTML5, CSS3 e JavaScript puro (Vanilla JS), utilizando a **Fetch API** para comunicação assíncrona.


* **Backend**: Servidor em Node.js utilizando o framework **Express** para gerenciamento de rotas e middleware.


* **Banco de Dados**: MongoDB operando como serviço local.


* **Camada de Dados (ODM)**: Mongoose para modelagem, validação e persistência de documentos.



---

## 3. Estrutura de Pastas

```text
megastore-app/
├── backend/            # Lógica do servidor e conexão com banco
│   ├── models/
│   │   └── Produto.js  # Esquema (Schema) do Mongoose
│   ├── server.js       # Ponto de entrada da API e rotas
│   └── package.json    # Gerenciamento de dependências
└── frontend/           # Interface do usuário (Cliente)
    ├── index.html      # Estrutura e marcação da página
    ├── style.css       # Estilização visual e responsividade
    └── app.js          # Lógica de integração e operações Fetch

```

---

## 4. Detalhamento Técnico

### 4.1 Modelo de Dados (`backend/models/Produto.js`)

O modelo utiliza um **Schema** flexível do Mongoose. O diferencial pedagógico é o uso do tipo `Object` para o campo `caracteristicas`, permitindo que cada documento armazene propriedades técnicas únicas sem afetar os outros registros da coleção.

### 4.2 Endpoints da API (`backend/server.js`)

O backend expõe uma API RESTful com os seguintes endpoints documentados:

| Operação | Verbo HTTP | Rota | Descrição |
| --- | --- | --- | --- |
| **Listar** | `GET` | `/api/produtos` | Retorna todos os produtos cadastrados no banco.

 |
| **Cadastrar** | `POST` | `/api/produtos` | Insere um novo documento JSON no MongoDB.

 |
| **Atualizar** | `PUT` | `/api/produtos/:id` | Altera dados de um produto específico via ID.

 |
| **Excluir** | `DELETE` | `/api/produtos/:id` | Remove permanentemente um produto pelo ID.

 |

### 4.3 Interface e Lógica (`frontend/app.js`)

A interface interage com o usuário de forma fluida. O sistema gerencia um estado interno (`idEdicao`) que altera o comportamento do formulário entre as funções de **Cadastro** (POST) e **Edição** (PUT) de acordo com a ação do usuário.

---

## 5. Guia de Instalação e Uso

### 5.1 Pré-requisitos

* **Node.js** instalado (v14 ou superior).


* **MongoDB Community Server** rodando localmente na porta `27017`.



### 5.2 Execução do Backend

1. Acesse a pasta `backend/` via terminal.


2. Instale as dependências necessárias: `npm install`.


3. Inicie o servidor: `node server.js`.


4. Confirme a mensagem de status: `✅ Conectado ao MongoDB com sucesso!`.



### 5.3 Execução do Frontend

1. Abra o arquivo `frontend/index.html` em qualquer navegador moderno.


2. Preencha o formulário para adicionar novos itens e utilize as ações de **Editar** ou **Excluir** para testar o CRUD completo.



---

## 6. Marcas Formativas (SENAC)

Este projeto foi estruturado para desenvolver as seguintes competências:

* **Domínio Técnico-Científico**: Manipulação de APIs REST e bancos de dados orientados a documentos.


* **Visão Crítica**: Capacidade de analisar a flexibilidade do NoSQL frente ao modelo relacional.


* **Autonomia Digital**: Configuração e integração de múltiplas camadas de software.



---

*Documentação desenvolvida pelo Prof. Deyson para a Unidade Curricular 14.*