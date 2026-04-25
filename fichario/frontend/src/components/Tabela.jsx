function Tabela({ pessoas, onEditar, onExcluir }) {
  if (pessoas.length === 0) {
    return <p>Nenhuma pessoa cadastrada ainda.</p>
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>CPF</th>
          <th>Idade</th>
          <th>Sexo</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {pessoas.map(pessoa => (
          <tr key={pessoa.id}>
            <td>{pessoa.id}</td>
            <td>{pessoa.nome}</td>
            <td>{pessoa.cpf}</td>
            <td>{pessoa.idade}</td>
            <td>{pessoa.sexo === 'M' ? 'Masculino' : 'Feminino'}</td>
            <td>
              <button onClick={() => onEditar(pessoa)}>Editar</button>
              <button onClick={() => onExcluir(pessoa.id)}>Excluir</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default Tabela
