require("dotenv").config();

const express = require("express");

const sequelize = require("./config/database");

const Veiculo = require("./models/Veiculos");

const app = express();

app.use(express.json());

app.get("/", (req, res)=> {
    res.status(200).json("Página Inicial.")
})

app.get("/veiculos", (req, res)=>{
    res.status(200).json({
        placa: "UBX-6H58",
        modelo: "Hyunday Creta",
        ano: 2020,
        cor: "Prata Sense"
    })
})
const PORT = process.env.PORT || 3000;
console.log("Tentando conectar com o banco de dados.")

sequelize.sync().then(
    ()=>{
    app.listen(3000, ()=>{
        console.log("Servidor Rodando em: http://localhost:3000")
    })
}).catch(err=>{
    console.log("Erro ao conectar: ", err)
})
