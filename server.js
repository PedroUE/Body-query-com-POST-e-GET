import express from "express";
import dotenv from "dotenv";

import dados from "./src/data/dados.js";
const { bruxos, varinhas, pocoes, animais } = dados;

const app = express();
app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 300;


app.get("/", (req, res) => {
    res.send("🚀 Servidor funcionando...");
});


app.get('/bruxos', (req, res) => {
    const { casa, ano, especialidade, nome } = req.query;
    let resultado = bruxos;
  
    if (casa) {
      resultado = resultado.filter(b => b.casa.toLowerCase() === casa.toLowerCase());
    }
  
    if (ano) {
      resultado = resultado.filter(b => b.ano == ano);
    }
  
    if (especialidade) {
      resultado = resultado.filter(b => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()));
    }
  
    if (nome) {
      resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }
  
    res.status(200).json({
      total: resultado.length,
      data: resultado
    });
});

app.get('/varinhas', (req, res) => {
  const {material, nucleo} = req.query;
  let resultado = varinhas;

  if (material) {
    resultado = resultado.filter(b => b.material.toLowerCase() === material.toLowerCase());
  }

  if (nucleo) {
    resultado = resultado.filter(b => b.nucleo.toLowerCase() === nucleo.toLowerCase());
  } 


  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});

app.get('/pocoes', (req, res) => {
  const {nome, efeito} = req.query;
  let resultado = pocoes;

  if (nome) {
    resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
  }

  if (efeito) {
    resultado = resultado.filter(b => b.efeito.toLowerCase() === efeito.toLowerCase());
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});

app.get('/animais', (req, res) => {
  const {nome, tipo} = req.query;
  let resultado = animais;

  if (nome) {
    resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
  }

  if (tipo) {
    resultado = resultado.filter(b => b.tipo.toLowerCase() === tipo.toLowerCase());
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});

app.post("/bruxos", (req, res) => {
    const {nome, casa, ano, varinha, mascote, patrono, especialidade, vivo} = req.body;

    if (!nome || !casa || !ano || !vivo) {
        return res.status(400).json({
            success: false,
            message: "Nome, casa, ano e estar vivo são obrigatórios para um bruxo!"
        });
    }

    const novoBruxo = {

        id : bruxos.length + 1,
        nome,
        casa : casa,
        ano : parseInt(ano),
        varinha : varinha || "Ainda não definida",
        mascote : mascote || "Ainda não definido",
        patrono : patrono || "Ainda não descoberto",
        especialidade : especialidade || "Ainda não descoberto",
        vivo : vivo

    }

    bruxos.push (novoBruxo);

    res.status(201).json({
        success : true,
        message : "Novo bruxo adicionado a Hogwarts!",
        data : novoBruxo
    });
});

app.post("/varinhas", (req, res) => {
  const {material, nucleo, comprimento} = req.body;

  if (!material || !nucleo || !comprimento) {
      return res.status(400).json({
          success: false,
          message: "material, nucleo, comprimento são obrigatórios para uma varinha!"
      });
  }

  const novaVarinha = {

      id : varinhas.length + 1,
      nucleo : nucleo,
      material: material,
      comprimento : parseInt(comprimento)
  }

  varinhas.push (novaVarinha);

  res.status(201).json({
      success : true,
      message : "Nova Varinha adicionada!",
      data : novaVarinha
  });
});

app.get("/stats", (req, res) => {
  const casa = req.query;
  let resultado = bruxos;

  if (casa) {
    resultado = resultado.filter(b => b.casa.toLowerCase().includes(casa.toLowerCase()));
  }

  res.status(200).json({
    total: resultado.length,
    casa,
  });
});

app.listen(serverPort, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${serverPort} 🚀`);
});