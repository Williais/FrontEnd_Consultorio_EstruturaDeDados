import { Plus, ArrowRight, Bell } from 'lucide-react'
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

function formatarHora(dataISO) {
  if (!dataISO) return '--:--'
  return new Date(dataISO).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function calcularEspera(dataISO) {
  if (!dataISO) return '0 min'
  const diff = Math.max(0, Math.floor((Date.now() - new Date(dataISO).getTime()) / 60000))
  if (diff < 60) return `${diff} min`
  return `${Math.floor(diff / 60)}h ${diff % 60}m`
}

export function CardProximo({ proximo, onAdicionarFila, onChamarProximo }) {
  if (!proximo) return null

  const ehPreferencial = proximo.tipoFila === 'PREFERENCIAL'
  const ehIdoso = calcularIdade(proximo.dataNascimento) >= 60
  const motivos = []
  if (ehIdoso) motivos.push('60+')
  if (proximo.possuiDeficiencia) motivos.push('PCD')

  return (
    <section className="card-proximo">
      <div className={`card-proximo-info-box ${ehPreferencial ? 'pref' : 'comum'}`}>
        <div className="card-proximo-topo">
          <span className="card-proximo-rotulo">PRÓXIMO ATENDIMENTO</span>
          <span className={`card-proximo-badge ${ehPreferencial ? 'pref' : 'comum'}`}>
            {ehPreferencial
              ? `Preferencial${motivos.length ? ` · ${motivos.join(', ')}` : ''}`
              : 'Comum'}
          </span>
        </div>

        <div className="card-proximo-dados">
          <strong className="card-proximo-nome">{proximo.nome}</strong>
          <span className="card-proximo-meta">{proximo.cpf}</span>
          <span className="card-proximo-meta">
            Chegada {formatarHora(proximo.horarioEntrada)} · Espera {calcularEspera(proximo.horarioEntrada)}
          </span>
        </div>
      </div>

      <div className="card-proximo-acoes">
        <button type="button" className="btn-outline" onClick={onAdicionarFila}>
          <Plus size={15} />
          <span>Adicionar à Fila</span>
        </button>

        <button type="button" className="btn-chamar" onClick={onChamarProximo}>
          <Bell size={15} />
          <span>Chamar Próximo</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  )
}