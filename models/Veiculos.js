
const sequelize = require("..config/database");

const { DataTypes } = require("sequelize");

const Veiculo = sequelize.define('Veiculo',{
    placa:{
        type: DataTypes.STRING,
        allowNull: false
    },
    modelo:{
        type: DataTypes.STRING,
        allowNull: false
    },
    ano:{
        validate:{
            
        },
        allowNull: false
    },
    cor:{
        type: DataTypes.STRING,
        allowNull: false
    },
    preco:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    linkImagem:{
        type: DataTypes.STRING,
        allowNull: false
    }

})

module.exports = Veiculo;