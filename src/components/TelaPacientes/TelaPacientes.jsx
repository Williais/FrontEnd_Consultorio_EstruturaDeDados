import { useState } from 'react'
import { Search, UserPlus } from 'lucide-react'
import './style.css'

function calcularIdade(dataNascimento) {
  if (!dataNascimento) return 0
  const hoje = new Date()
  const nasc = new Date(dataNascimento)
  let idade = hoje.getFullYear() - nasc.getFullYear()
  const m = hoje.getMonth() - nasc.getMonth()
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--
  return idade
}

function formatarDataBR(dataISO) {
  if (!dataISO) return '-'
  const [ano, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}/${ano}`
}

export function TelaPacientes({ pacientes, onNovoPaciente }) {
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('todos')

  const filtrados = pacientes.filter((p) => {
    const idade = calcularIdade(p.dataNascimento)
    const ehPref = idade >= 60 || p.possuiDeficiencia
    if (filtro === 'preferencial' && !ehPref) return false
    if (filtro === 'comum' && ehPref) return false

    const termo = busca.toLowerCase()
    return (
      p.nome.toLowerCase().includes(termo) ||
      p.cpf.toLowerCase().includes(termo)
    )
  })

  return (
    <section className="tela-lista">
      <div className="tela-cabecalho">
        <div className="tela-titulo-grupo">
          <h1 className="tela-titulo">Pacientes</h1>
          <span className="tela-contador">{pacientes.length} cadastrados</span>
        </div>

        <button type="button" className="btn-chamar" onClick={onNovoPaciente}>
          <UserPlus size={15} />
          <span>Novo Paciente</span>
        </button>
      </div>

      <div className="tela-filtros">
        <div className="input-busca-box">
          <Search size={15} className="icone-busca" />
          <input
            type="text"
            placeholder="Buscar por CPF ou nome..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className="filtro-segmentado">
          {['todos', 'preferencial', 'comum'].map((item) => (
            <button
              key={item}
              type="button"
              className={filtro === item ? 'ativo' : ''}
              onClick={() => setFiltro(item)}
            >
              {item === 'todos' ? 'Todos' : item === 'preferencial' ? 'Preferencial' : 'Comum'}
            </button>
          ))}
        </div>
      </div>

      <div className="tabela-wrapper">
        <table className="tabela-dados">
          <thead>
            <tr>
              <th>Paciente</th>
              <th>CPF</th>
              <th>Nascimento / Idade</th>
              <th>Classificação</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.length === 0 ? (
              <tr>
                <td colSpan={4} className="tabela-vazia">
                  Nenhum paciente encontrado.
                </td>
              </tr>
            ) : (
              filtrados.map((p) => {
                const idade = calcularIdade(p.dataNascimento)
                const ehIdoso = idade >= 60
                const ehPref = ehIdoso || p.possuiDeficiencia
                const motivos = []
                if (ehIdoso) motivos.push('60+')
                if (p.possuiDeficiencia) motivos.push('PCD')

                return (
                  <tr key={p.cpf}>
                    <td>
                      <strong className="celula-principal">{p.nome}</strong>
                      <span className="celula-secundaria">{p.email}</span>
                    </td>
                    <td className="tabular">{p.cpf}</td>
                    <td className="tabular">
                      {formatarDataBR(p.dataNascimento)}{' '}
                      <span className="texto-suave">({idade} anos)</span>
                    </td>
                    <td>
                      <span className={`badge-tabela ${ehPref ? 'pref' : 'comum'}`}>
                        <span className={`ponto-indicador ${ehPref ? 'ponto-preferencial' : 'ponto-comum'}`} />
                        {ehPref ? `Preferencial · ${motivos.join(', ')}` : 'Comum'}
                      </span>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}