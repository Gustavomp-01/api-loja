// Importar o Express
import express from "express";

const app = express();
const porta = 3000;

//Converte para JSON
app.use(express.json());

//==== ROTAS ====

app.get("/", (request, response) => {
    response.send("<h2>Bem-vindo(a) à nossa Loja</h2>");
})

//==== FUNCTIONS ====

//==== RODA O SERVER =====

app.listen(porta, () =>{
    console.log(`Servidor Express rodando em http://localhost:${porta}`);       
    
})