import { useState, useEffect } from 'react'

function Modal({ pessoa, onSalvar, onFechar }) {
  const [dados, setDados] = useState({
    nome: '',
    cpf: '',
    idade: '',
    sexo: ''
  })

  useEffect(() => {
    if (pessoa) {
      setDados(pessoa)
    }
  }, [pessoa])

  function handleChange(e) {
    setDados({ ...dados, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSalvar(dados)
  }

  if (!pessoa) return null

  return (
    <div className="overlay">
      <div className="modal">
        <h2>Editar Pessoa</h2>
        <form onSubmit={handleSubmit}>
          <input name="nome" placeholder="Nome" value={dados.nome} onChange={handleChange} required />
          <input name="cpf" placeholder="CPF" value={dados.cpf} onChange={handleChange} required />
          <input name="idade" placeholder="Idade" type="number" value={dados.idade} onChange={handleChange} required />
          <select name="sexo" value={dados.sexo} onChange={handleChange} required>
            <option value="">Sexo</option>
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
          </select>
          <button type="submit">Salvar</button>
          <button type="button" onClick={onFechar}>Cancelar</button>
        </form>
      </div>
    </div>
  )
}

export default Modal
