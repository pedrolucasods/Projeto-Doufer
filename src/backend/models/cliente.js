const db = require('../database')
const {DataTypes} = require('sequelize')

const Cliente = db.define('clientes',{
    nome:{
        type: DataTypes.STRING,
        allowNull: false
    },
    nome_empresa:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    telefone:{
        type: DataTypes.STRING,
        allowNull: true
    },
    cpf:{
        type: DataTypes.STRING,
        allowNull: false
    },
    tipo_cliente:{
        type: DataTypes.ENUM('pessoa','empresa'),
        allowNull: false
    }
})

module.exports = Cliente
