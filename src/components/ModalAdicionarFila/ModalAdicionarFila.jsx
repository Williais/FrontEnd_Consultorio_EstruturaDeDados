import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import './style.css'

export function ModalAdicionarFila({ pacientes, onFechar, onAdicionar }) {
  const [busca, setBusca] = useState('')

  const pacientesFiltrados = pacientes.filter(
    (p) =>
      p.cpf.toLowerCase().includes(busca.toLowerCase()) ||
      p.nome.toLowerCase().includes(busca.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()
    if (!busca.trim()) return
    onAdicionar(busca.trim())
  }

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-caixa" onClick={(e) => e.stopPropagation()}>
        <div className="modal-cabecalho">
          <h2 className="modal-titulo">Adicionar à fila</h2>
          <button type="button" className="modal-fechar" onClick={onFechar}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-corpo-fila">
          <form className="fila-busca-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Digite o CPF ou nome do paciente..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
            <button type="submit" className="botao-salvar">
              <Plus size={14} />
              Adicionar
            </button>
          </form>

          <div className="fila-lista-pacientes">
            {pacientesFiltrados.length === 0 ? (
              <p className="fila-lista-vazia">Nenhum paciente encontrado.</p>
            ) : (
              pacientesFiltrados.map((paciente) => (
                <div key={paciente.cpf} className="fila-item-paciente">
                  <div className="fila-item-info">
                    <strong>{paciente.nome}</strong>
                    <span>{paciente.cpf}</span>
                  </div>
                  <button
                    type="button"
                    className="botao-adicionar-item"
                    onClick={() => onAdicionar(paciente.cpf)}
                  >
                    Adicionar
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}