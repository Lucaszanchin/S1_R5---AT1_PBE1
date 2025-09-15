
const express = require("express"); // Importa o Express (o que ajuda a criar servidor HTTP)
const app = express(); // Cria o servidor
const PORT = 3001; // Porta onde o servidor vai rodar


app.use(express.json()); // Faz o servidor entender JSON no corpo das requisições


app.post('/soma', (req, res) => { // Aqui a gente cria a rota POST /soma
    try {
        
        const {soma} = req.body; // Pega do corpo da requisição o objeto soma (com os números)

        
        console.log(soma); // Mostra no console o que chegou, só pra gente ver

        
        const resultado = soma.num1 + soma.num2 + soma.num3 // Faz a soma dos três números

        /
        res.status(200).json({ // Manda de volta pro cliente uma resposta com o resultado da soma
            message: `Olá, a soma de ${soma.num1} + ${soma.num2} + ${soma.num3} é igual a ${resultado}!`
        });

    } catch (error) {
        
        console.log(error);
        res.status(500).json(error); // Manda o erro pro cliente
    }
});

// Liga o servidor na porta escolhida
app.listen(PORT, () => { // Liga o servidor na porta escolhida
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
