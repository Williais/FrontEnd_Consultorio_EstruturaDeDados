import { ClipboardList, Users, History } from 'lucide-react'
import './style.css'

export function Navbar({ abaAtiva, onMudarAba, contagens }) {
  const itens = [
    { id: 'fila', label: 'Fila de Atendimento', icone: ClipboardList, qtd: contagens.fila },
    { id: 'pacientes', label: 'Pacientes', icone: Users, qtd: contagens.pacientes },
    { id: 'historico', label: 'Histórico', icone: History, qtd: contagens.historico },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {itens.map(({ id, label, icone: Icone, qtd }) => {
          const ativo = abaAtiva === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onMudarAba(id)}
              className={`navbar-item ${ativo ? 'ativo' : ''}`}
            >
              <Icone size={15} />
              <span>{label}</span>
              <span className="navbar-badge">{qtd}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}