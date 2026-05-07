// Importaçao de bibliotecas e arquivos
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const Produto = require('./models/Produto')

const app = express()

// Middlewares
app.use(express.json())  //Permite que o express entenda JSON no corpo da requisição
app.use(cors()) //Permite o frontend acessar o backend em portas diferentes

// Conexao com o Mongo DB
mongoose.connect('mongodb://localhost:27017/megastore_db')

    // retorno de sucesso da conexão
    .then(() =>{
        console.log("✅ Conectado ao MongoDB com sucesso!")
    })
    // retorno de falha na conexão
    .catch((err) =>{
        console.log("❌ Erro ao conectar ao MongoDB: ", err)
    })

// Rotas da API

// 1- Rota para listar todos os produtos (READ)
app.get('/api/produtos', async (req, res) => {
    try {
        const produtos = await Produto.find().sort({createdAt: -1})
        res.json(produtos)
    } catch (error) {
        res.status(500).json({mensagem: " Erro ao buscar produtos"})
    }
})

// 2- Rota para Cadastrar novo produto (CREATE)
app.post('/api/produtos', async (req, res) =>{
    try {
        const novoProduto = new Produto(req.body)
        await novoProduto.save()
        res.status(201).json(novoProduto)
    } catch (error) {
        res.status(400).json({mensagem: " Erro ao cadastrar produto", error})
    }
})




// inicializaçao do servidor
const PORT = 3000
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`)
})