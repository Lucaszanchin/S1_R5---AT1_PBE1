const express = require("express"); // Importa o Express
const app = express(); // Cria a aplicação Express
const PORT = 3002; // Define a porta

app.use(express.json()); // Habilita o express para receber JSON no body


const usuarioEsperado = "lucas"; //Usuário e senha esperados
const senhaEsperada = "1234";


app.post("/login", (req, res) => { //Rota POST /login
  try {
    const { usuario, senha } = req.body;

    if (usuario === usuarioEsperado && senha === senhaEsperada) {
      return res.status(200).json({ message: "Login realizado com sucesso!" });
    }

    return res.status(401).json({ //se não bater com o esperado
      message: "Usuário ou senha incorretos",});

  } catch (error) {
    console.error('Erro ao processar requisição:',error);

    return res.status(500).json({ //erro inesperado no servidor
      message: "Erro interno no servidor",
    });
  }
});


app.listen(PORT, () => { //Inicia o servidor
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
