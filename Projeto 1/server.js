
const express = require("express"); // Importa o Express (o que ajuda a criar servidor HTTP)
const app = express(); // Cria a aplicação Express
const PORT = 8081; // Define a porta que o servidor vai rodar

app.use(express.json()); // Esse aqui serve pra dizer pro Express entender JSON no corpo das requisições

// Cria uma rota POST em /mensagem
app.post('/mensagem', (req, res) => { // Cria uma rota POST em /mensagem
    try {
       
        const { novoUsuario} = req.body; // Aqui a gente puxa do corpo da requisição o objeto novoUsuario

        
        console.log(novoUsuario); // Só pra conferir no console o que chegou
 
        
        res.status(200).json({ // Responde pro cliente com uma mensagem bonitinha
            message: `Olá, ${novoUsuario.nome}! Você tem ${novoUsuario.idade} anos e torce para o ${novoUsuario.timeFavorito}!`
        });

    } catch (error) { //Serve se caso ocoorre um erro
        
        console.log(error);
        res.status(500).json(error); // Manda o erro pro cliente
    }
});


app.listen(PORT, () => { // Aqui a gente liga o servidor na porta que escolhemos lá em cima
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
