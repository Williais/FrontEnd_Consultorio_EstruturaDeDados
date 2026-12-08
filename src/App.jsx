import { useState, useEffect, useCallback } from 'react'
import { Header } from './components/Header/Header'
import { Card } from './components/Card/Card'
import { Tabela } from './components/Tabela/Tabela'
import { ModalCadastro } from './components/ModalCadastro/ModalCadastro'
import { ModalAdicionarFila } from './components/ModalAdicionarFila/ModalAdicionarFila'
import { ModalFichaPaciente } from './components/ModalFichaPaciente/ModalFichaPaciente'
import {
  buscarStatusFila,
  listarPacientes,
  cadastrarPaciente,
  adicionarPacienteNaFila,
  removerPacienteDaFila,
} from './services/api'
import './App.css'

function App() {
  const [modalCadastroAberto, setModalCadastroAberto] = useState(false)
  const [modalFilaAberto, setModalFilaAberto] = useState(false)
  const [pacienteSelecionado, setPacienteSelecionado] = useState(null)
  const [pacientesCadastrados, setPacientesCadastrados] = useState([])
  const [statusFila, setStatusFila] = useState({
    filaPreferencial: [],
    filaComum: [],
    proximoAtendimento: null,
    regraAlternancia: 'Preferencial',
    totalAguardando: 0,
    atendidosHoje: 0,
  })

  const carregarDados = useCallback(async () => {
    try {
      const [dadosFila, dadosPacientes] = await Promise.all([
        buscarStatusFila(),
        listarPacientes(),
      ])
      setStatusFila(dadosFila)
      setPacientesCadastrados(dadosPacientes)
    } catch (erro) {
      console.error(erro)
    }
  }, [])

  useEffect(() => {
    carregarDados()
  }, [carregarDados])

  async function handleSalvarPaciente(dadosPaciente) {
    try {
      await cadastrarPaciente(dadosPaciente)
      setModalCadastroAberto(false)
      await carregarDados()
      alert('Paciente cadastrado com sucesso!')
    } catch (erro) {
      alert(erro.message)
    }
  }

  async function handleAdicionarFila(cpf) {
    try {
      await adicionarPacienteNaFila(cpf)
      setModalFilaAberto(false)
      await carregarDados()
    } catch (erro) {
      alert(erro.message)
    }
  }

  async function handleRemoverFila(cpf) {
    const confirmar = window.confirm('Deseja remover este paciente da fila?')
    if (!confirmar) return

    try {
      await removerPacienteDaFila(cpf)
      await carregarDados()
    } catch (erro) {
      alert(erro.message)
    }
  }

  return (
    <>
      <Header
        onNovoPaciente={() => setModalCadastroAberto(true)}
        onAdicionarFila={() => setModalFilaAberto(true)}
      />

      {modalCadastroAberto && (
        <ModalCadastro
          onFechar={() => setModalCadastroAberto(false)}
          onSalvar={handleSalvarPaciente}
        />
      )}

      {modalFilaAberto && (
        <ModalAdicionarFila
          pacientes={pacientesCadastrados}
          onFechar={() => setModalFilaAberto(false)}
          onAdicionar={handleAdicionarFila}
        />
      )}

      {pacienteSelecionado && (
        <ModalFichaPaciente
          paciente={pacienteSelecionado}
          onFechar={() => setPacienteSelecionado(null)}
        />
      )}

      <div className="barra-metricas">
        <Card titulo="Total aguardando" contagem={statusFila.totalAguardando} />
        <Card
          titulo="Preferencial"
          contagem={statusFila.filaPreferencial.length}
          iconPrefComun="Preferencial"
        />
        <Card
          titulo="Comum"
          contagem={statusFila.filaComum.length}
          iconPrefComun="Comum"
        />
        <Card titulo="Atendidos hoje" contagem={statusFila.atendidosHoje} />
        <Card
          titulo="Regra de alternância"
          alternancia={statusFila.regraAlternancia}
        />
      </div>

      <div className="container-tabela">
        <Tabela
          tipo="preferencial"
          pacientes={statusFila.filaPreferencial}
          onVerPaciente={(paciente) => setPacienteSelecionado(paciente)}
          onRemoverFila={handleRemoverFila}
        />

        <Tabela
          tipo="comum"
          pacientes={statusFila.filaComum}
          onVerPaciente={(paciente) => setPacienteSelecionado(paciente)}
          onRemoverFila={handleRemoverFila}
        />
      </div>
    </>
  )
}

export default App