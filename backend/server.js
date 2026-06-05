const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'prova'
});

db.connect((err) => {
  if (err) {
    console.error('Errore MySQL:', err);
    return;
  }

  console.log('MySQL collegato');
});

app.get('/clienti', (req, res) => {

  db.query(
    'SELECT * FROM clienti ORDER BY id DESC',
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(results);
    }
  );

});

app.post('/clienti', (req, res) => {

  const { nome } = req.body;

  db.query(
    'INSERT INTO clienti (nome) VALUES (?)',
    [nome],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        id: result.insertId
      });

    }
  );

});

app.listen(3000, () => {
  console.log('Server avviato sulla porta 3000');
});