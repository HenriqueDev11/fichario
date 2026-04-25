import { useState, useEffect } from "react";
import axios from 'axios'
import Form from './components/Form'
import Tabela from './components/Tabela'
import Modal from './components/Modal'
import './App.css'

const API = 'http://localhost:3001'

function App() {
  const [pessoas, setPessoas] = useState([])
  const [pessoaEditando, setPessoaEditando] = useState(null)

  useEffect(() => {
    buscarPessoas()
  }, [])

  async function  buscarPessoas() {
    const response = await axios.get(`${API}/pessoas`)
    setPessoas(response.data)
  }

  async function cadastrar(dados) {
    await axios.post(`${API}/pessoas`, dados)
    buscarPessoas()
  }

  async function editar(dados) {
    await axios.put(`${API}/pessoas/${dados.id}`, dados)
    setPessoaEditando(null)
    buscarPessoas()
  }

  async function excluir(id) {
    if (confirm('Tem certeza que deseja excluir?')) {
      await axios.delete(`${API}/pessoas/${id}`)
      buscarPessoas()
    }
  }

  return (
    <div>
      <h1>Fichário</h1>
      <div className="container">
      <Form onSalvar={cadastrar} />
      <Tabela pessoas={pessoas} onEditar={setPessoaEditando} onExcluir={excluir} />
      <Modal pessoa={pessoaEditando} onSalvar={editar} onFechar={() => setPessoaEditando(null)} />
      </div>
    </div>
  )
  }

export default App

