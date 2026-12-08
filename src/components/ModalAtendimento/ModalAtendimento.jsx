import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import './style.css'

export function ModalAtendimento({ paciente, onFechar, onConfirmar }) {
  const [medico, setMedico] = useState('Dra. Carla Mendes')
  const [descricao, setDescricao] = useState('')

  const agora = new Date()
  const dataHoje = agora.toLocaleDateString('pt-BR')
  const horaAgora = agora.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })

  const ehPreferencial = paciente.tipoFila === 'PREFERENCIAL'

  function handleSubmit(e) {
    e.preventDefault()
    onConfirmar(medico, descricao)
  }

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-caixa" onClick={(e) => e.stopPropagation()}>
        <div className="modal-cabecalho">
          <div className="atendimento-titulo-grupo">
            <Stethoscope size={18} className="icone-teal" />
            <h2 className="modal-titulo">Registrar Atendimento</h2>
          </div>
          <span className={`card-proximo-badge ${ehPreferencial ? 'pref' : 'comum'}`}>
            {ehPreferencial ? 'Preferencial' : 'Comum'}
          </span>
        </div>

        <form className="modal-formulario" onSubmit={handleSubmit}>
          <div className="atendimento-paciente-box">
            <div>
              <strong className="atendimento-paciente-nome">{paciente.nome}</strong>
              <span className="atendimento-paciente-cpf">CPF: {paciente.cpf}</span>
            </div>
            <span className="atendimento-status-tag">Será removido da fila</span>
          </div>

          <div className="campo-linha">
            <div className="campo-grupo">
              <label>Data</label>
              <input type="text" value={dataHoje} readOnly />
            </div>
            <div className="campo-grupo">
              <label>Hora</label>
              <input type="text" value={horaAgora} readOnly />
            </div>
          </div>

          <div className="campo-grupo">
            <label htmlFor="medico">Dentista / Médico</label>
            <select
              id="medico"
              value={medico}
              onChange={(e) => setMedico(e.target.value)}
              className="campo-select"
            >
              <option value="Dra. Carla Mendes">Dra. Carla Mendes</option>
              <option value="Dr. Rafael Lima">Dr. Rafael Lima</option>
              <option value="Dra. Juliana Costa">Dra. Juliana Costa</option>
            </select>
          </div>

          <div className="campo-grupo">
            <label htmlFor="descricao">Descrição do atendimento</label>
            <textarea
              id="descricao"
              rows={4}
              placeholder="Procedimento realizado, observações clínicas ou encaminhamento..."
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              className="campo-textarea"
              required
            />
          </div>

          <div className="modal-rodape">
            <button type="button" className="botao-cancelar" onClick={onFechar}>
              Fechar
            </button>
            <button type="submit" className="botao-salvar">
              Salvar Atendimento
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}