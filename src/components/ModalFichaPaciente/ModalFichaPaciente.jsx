import { X } from 'lucide-react'
import './style.css'

export function ModalFichaPaciente({ paciente, onFechar }) {
  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-caixa" onClick={(e) => e.stopPropagation()}>
        <div className="modal-cabecalho">
          <h2 className="modal-titulo">Ficha do paciente</h2>
          <button type="button" className="modal-fechar" onClick={onFechar}>
            <X size={18} />
          </button>
        </div>

        <div className="ficha-conteudo">
          <div className="ficha-campo">
            <span className="ficha-rotulo">Nome</span>
            <span className="ficha-valor">{paciente.nome}</span>
          </div>

          <div className="ficha-linha">
            <div className="ficha-campo">
              <span className="ficha-rotulo">CPF</span>
              <span className="ficha-valor">{paciente.cpf}</span>
            </div>

            <div className="ficha-campo">
              <span className="ficha-rotulo">Data de nascimento</span>
              <span className="ficha-valor">{paciente.dataNascimento}</span>
            </div>
          </div>

          <div className="ficha-linha">
            <div className="ficha-campo">
              <span className="ficha-rotulo">Telefone</span>
              <span className="ficha-valor">{paciente.telefone || '-'}</span>
            </div>

            <div className="ficha-campo">
              <span className="ficha-rotulo">CEP</span>
              <span className="ficha-valor">{paciente.cep || '-'}</span>
            </div>
          </div>

          <div className="ficha-campo">
            <span className="ficha-rotulo">E-mail</span>
            <span className="ficha-valor">{paciente.email || '-'}</span>
          </div>

          <div className="ficha-campo">
            <span className="ficha-rotulo">PCD</span>
            <span className="ficha-valor">
              {paciente.possuiDeficiencia ? 'Sim' : 'Não'}
            </span>
          </div>
        </div>

        <div className="ficha-rodape">
          <button type="button" className="botao-cancelar" onClick={onFechar}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}