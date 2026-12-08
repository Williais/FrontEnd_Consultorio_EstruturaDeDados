const BASE_URL = 'http://localhost:8080/api'

function adaptarItemFila(item) {
  return {
    ...item.paciente,
    possuiDeficiencia: Boolean(item.paciente.isPCD),
    horarioEntrada: item.horarioEntrada,
    tipoFila: item.tipoFila,
  }
}

export async function buscarStatusFila() {
  const response = await fetch(`${BASE_URL}/fila`)
  if (!response.ok) {
    throw new Error('Erro ao carregar a fila.')
  }
  const dados = await response.json()

  return {
    filaPreferencial: (dados.filaPreferencial || []).map(adaptarItemFila),
    filaComum: (dados.filaComum || []).map(adaptarItemFila),
    proximoAtendimento: dados.proximoAtendimento
      ? adaptarItemFila(dados.proximoAtendimento)
      : null,
    regraAlternancia: dados.regraAlternancia || 'Preferencial',
    totalAguardando: dados.totalAguardando || 0,
    atendidosHoje: dados.atendidosHoje || 0,
  }
}

export async function cadastrarPaciente(dadosPaciente) {
  const payload = {
    nome: dadosPaciente.nome,
    cpf: dadosPaciente.cpf,
    dataNascimento: dadosPaciente.dataNascimento,
    cep: dadosPaciente.cep,
    telefone: dadosPaciente.telefone,
    email: dadosPaciente.email,
    isPCD: dadosPaciente.possuiDeficiencia,
  }

  const response = await fetch(`${BASE_URL}/pacientes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('Erro ao cadastrar paciente. Verifique se o CPF já existe.')
  }

  return response.json()
}

export async function listarPacientes() {
  const response = await fetch(`${BASE_URL}/pacientes`)
  if (!response.ok) {
    throw new Error('Erro ao carregar pacientes cadastrados.')
  }
  const dados = await response.json()
  return dados.map((p) => ({
    ...p,
    possuiDeficiencia: Boolean(p.isPCD),
  }))
}

export async function chamarProximoPaciente(medico, descricao) {
  const response = await fetch(`${BASE_URL}/fila/chamar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ medico, descricao }),
  })

  if (!response.ok) {
    throw new Error('Erro ao chamar o próximo paciente.')
  }

  return response.json()
}

export async function listarHistorico() {
  const response = await fetch(`${BASE_URL}/fila/historico`)
  if (!response.ok) {
    throw new Error('Erro ao carregar o histórico de atendimentos.')
  }
  return response.json()
}

export async function adicionarPacienteNaFila(cpf) {
  const response = await fetch(`${BASE_URL}/fila/${encodeURIComponent(cpf)}`, {
    method: 'POST',
  })

  if (!response.ok) {
    throw new Error('Não foi possível adicionar à fila. Verifique o CPF.')
  }

  return response.json()
}

export async function removerPacienteDaFila(cpf) {
  const response = await fetch(`${BASE_URL}/fila/${encodeURIComponent(cpf)}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Erro ao remover paciente da fila.')
  }
}