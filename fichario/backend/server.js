const express = require('express')
const cors = require('cors')

const Database = require('better-sqlite3')

const db = new Database('fichario.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS pessoas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    cpf TEXT NOT NULL UNIQUE,
    idade INTEGER NOT NULL,
    sexo TEXT NOT NULL
    )
  `)

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Servidor do fichário funcionando, eba')
})

//Listar as pessoa
app.get('/pessoas', (req, res) => {
  const pessoas = db.prepare('SELECT * FROM pessoas').all()
  res.json(pessoas)
})

//cadastra pessoa
app.post('/pessoas', (req, res) => {
  const { nome, cpf, idade, sexo } = req.body
  const stmt = db.prepare('INSERT INTO pessoas (nome, cpf, idade, sexo) VALUES (?, ?, ?, ?)')
  const result = stmt.run(nome, cpf, idade, sexo)
  res.json({ id: result.lastInsertRowid, nome, cpf, idade, sexo })
})

app.put('/pessoas/:id', (req, res) => {
  const { nome, cpf, idade, sexo } = req.body
  const stmt = db.prepare('UPDATE pessoas SET nome=?, cpf=?, idade=?, sexo=? WHERE id=?')
  stmt.run(nome, cpf, idade, sexo, req.params.id)
  res.json({ mensagem: 'Atualizado com sucesso!' })
})

app.delete('/pessoas/:id', (req, res) => {
  db.prepare('DELETE FROM pessoas WHERE id=?').run(req.params.id)
  res.json({ mensagem: 'Excluído com sucesso!'})
})

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})
