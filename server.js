// importações

const express = require("express"); //Framework que cria o servidor e as rotas
const { criarBanco } = require("./database"); // A chave que vai abrir a conexão com o banco de dados

const app = express(); //Inicialização : ligando o motor do servidor

app.use(express.json()); // Tradutor : configura o express para entender dados enviados no formato JSON

// Criando a rota Principal / Rota raiz

app.get("/", (req, res) => {
  // res.send : Envia uma resposta simples (texto, html, json)
  res.send(`
        <body>
    <h1> ZelaCidade </h1>
    <h2> Gestão de Problemas Urbanos </h2>
    <p> Endpoint que leva os incidentes cadastrados: / incidentes </p>
        </body>


        `);
});

// porta do servidor

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

// Rota de istagem  - Para buscar todos os problemas registrados

app.get("/incidentes", async (req, res) => {
  const db = await criarBanco(); // Chamamos a função do outro arquivo . O await é o "aguarde", pois o banco precisa de tempo para abrir.

  const listaIncidentes = await db.all(`SELECT * FROM incidentes`);

  res.json(listaIncidentes); // Entrega esses dados em formato json
});

// Rota especifica

app.get("/incidentes/:id", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  const incidenteEspecifico = await db.all(
    `SELECT * FROM incidentes WHERE id = ?`,
    [id]
  );
  // ? é um espaço reservado que será preenchido pelo valor da variável [id]
  // Sql Injection é usado para segurança

  res.json(incidenteEspecifico);
});

//Rota Novos Registros

app.post("/incidentes", async (req, res) => {

    const {tipo_problema, localizacao, descricao, prioridade, nome_solicitante, data_registro, hora_registro} = req.body

    const db = await criarBanco()

    await db.run(`INSERT INTO incidentes(tipo_problema, localizacao, descricao, prioridade, nome_solicitante, data_registro, hora_registro)VALUES(?,?,?,?,?,?,?)`, [tipo_problema, localizacao, descricao, prioridade, nome_solicitante, data_registro, hora_registro])

    //Envia uma resposta de confirmação para o cliente que faz a requisição
    res.send(`incidente novo registrado: ${tipo_problema} registrado na data ${data_registro} por ${nome_solicitante}`)

})
