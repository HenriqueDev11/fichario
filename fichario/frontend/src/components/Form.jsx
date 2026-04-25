import { useState } from 'react'

function Form({ onSalvar }) {
  const [dados, setDados] = useState({
    nome: '',
    cpf: '',
    idade: '',
    sexo: ''
  })

  function handleChange(e) {
    setDados({ ...dados, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSalvar(dados)
    setDados({ nome: '', cpf: '', idade: '', sexo: '' })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="nome" placeholder="Nome" value={dados.nome} onChange={handleChange} required />
      <input name="cpf" placeholder="CPF" value={dados.cpf} onChange={handleChange} required />
      <input name="idade" placeholder="Idade" type="number" value={dados.idade} onChange={handleChange} required />
      <select name="sexo" value={dados.sexo} onChange={handleChange} required>
        <option value="">Sexo</option>
        <option value="M">Masculino</option>
        <option value="F">Feminino</option>
      </select>
      <button type="submit">Cadastrar</button>
    </form>
  )
}

export default Form
