const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'api_user',
  password: process.env.DB_PASSWORD || 'senha_super_segura',
  database: process.env.DB_NAME || 'pedras_preciosas',
  waitForConnections: true,
  connectionLimit: 10
});

// Inicializa a tabela e os dados padrão quando o banco estiver pronto
function initDB() {
  db.query(
    "CREATE TABLE IF NOT EXISTS gemas (id INT AUTO_INCREMENT PRIMARY KEY, nome VARCHAR(50), cor VARCHAR(50));",
    (err) => {
      if (err) {
        console.error('Aguardando MySQL ficar pronto...', err.message);
        setTimeout(initDB, 3000);
        return;
      }
      console.log('Conectado ao MySQL e tabela verificada!');
      db.query(
        "INSERT IGNORE INTO gemas (id, nome, cor) VALUES (1, 'Rubi', 'Vermelho'), (2, 'Esmeralda', 'Verde');"
      );
    }
  );
}

// Rota de saúde (útil para o Kubernetes saber se a API está viva)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// ROTA GET: Listar via JSON
app.get('/gemas', (req, res) => {
  db.query('SELECT * FROM gemas', (err, results) => {
    if (err) return res.status(500).send('Erro no banco de dados.');
    res.json(results);
  });
});

// ROTA POST: Inserir nova gema
app.post('/gemas', (req, res) => {
  const { nome, cor } = req.body;
  if (!nome || !cor) {
    return res.status(400).send('Nome e cor são obrigatórios.');
  }
  db.query('INSERT INTO gemas (nome, cor) VALUES (?, ?)', [nome, cor], (err) => {
    if (err) return res.status(500).send('Erro ao inserir.');
    res.status(201).send('Gema inserida com sucesso!');
  });
});

// ROTA DELETE: Deletar gema pelo ID
app.delete('/gemas/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM gemas WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send('Erro ao deletar.');
    res.status(200).send('Gema deletada com sucesso!');
  });
});

if (require.main === module) {
  initDB();
  app.listen(port, '0.0.0.0', () => {
    console.log(`API StonePedia rodando na porta ${port}`);
  });
}

module.exports = { app, db };