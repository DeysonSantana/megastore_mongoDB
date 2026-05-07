const mongoose = require('mongoose')

// Definir a estrutura do produto
const ProdutoSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: [true, 'O nome é obrigatório!']
        },
        preco: {
            type: Number,
            required: [true, 'O preço é obrigatório!']
        },
        categoria: {
            type: String,
            default: 0
        },
        estoque:{
            type: Number,
            default: 0
        },
        caracteristicas:{
            type: Object // Flexibilidade para aceitar qualquer atributo extra
        }
    },

    {
        timestamps: true // adiciona os campos data/hora de criação/atualização
    }
)

module.exports = mongoose.model('Produto', ProdutoSchema)