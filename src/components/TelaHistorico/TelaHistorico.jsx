import { useState } from 'react'
import { Search } from 'lucide-react'
import '../TelaPacientes/style.css'

function formatarDataBR(dataISO) {
  if (!dataISO) return '-'
  const [ano, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}/${ano}`
}

export function TelaHistorico({ historico }) {
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('todos')

  const filtrados = historico.filter((item) => {
    const ehPref = item.tipoFila === 'PREFERENCIAL'
    if (filtro === 'preferencial' && !ehPref) return false
    if (filtro === 'comum' && ehPref) return false

    const termo = busca.toLowerCase()
    return (
      (item.paciente?.nome || '').toLowerCase().includes(termo) ||
      (item.medico || '').toLowerCase().includes(termo) ||
      (item.descricao || '').toLowerCase().includes(termo)
    )
  })

  return (
    <section className="tela-lista">
      <div className="tela-cabecalho">
        <div className="tela-titulo-grupo">
          <h1 className="tela-titulo">Histórico de Atendimentos</h1>
          <span className="tela-contador">{historico.length} registros</span>
        </div>
      </div>

      <div className="tela-filtros">
        <div className="input-busca-box">
          <Search size={15} className="icone-busca" />
          <input
            type="text"
            placeholder="Buscar por paciente, dentista ou descrição..."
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
              <th>Data / Hora</th>
              <th>Paciente</th>
              <th>Fila</th>
              <th>Dentista</th>
              <th>Descrição</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.length === 0 ? (
              <tr>
                <td colSpan={5} className="tabela-vazia">
                  Nenhum atendimento registrado.
                </td>
              </tr>
            ) : (
              filtrados.map((item) => {
                const ehPref = item.tipoFila === 'PREFERENCIAL'
                return (
                  <tr key={item.id}>
                    <td className="tabular">
                      <strong className="celula-principal">{formatarDataBR(item.data)}</strong>
                      <span className="celula-secundaria">
                        {item.hora ? item.hora.slice(0, 5) : '--:--'}
                      </span>
                    </td>
                    <td>
                      <strong className="celula-principal">{item.paciente?.nome}</strong>
                      <span className="celula-secundaria">{item.paciente?.cpf}</span>
                    </td>
                    <td>
                      <span className={`badge-tabela ${ehPref ? 'pref' : 'comum'}`}>
                        <span className={`ponto-indicador ${ehPref ? 'ponto-preferencial' : 'ponto-comum'}`} />
                        {ehPref ? 'Preferencial' : 'Comum'}
                      </span>
                    </td>
                    <td>{item.medico}</td>
                    <td>{item.descricao}</td>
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