export const MOCK_CHART_DATA = [
  // Assunto: Iluminação Pública
  { tipo: "Reclamação", assunto: "Iluminação Pública", quantidade: 18, orgao: "Obras e Serviços Públicos" },
  { tipo: "Solicitação", assunto: "Iluminação Pública", quantidade: 12, orgao: "Obras e Serviços Públicos" },
  
  // Assunto: UPA / Saúde
  { tipo: "Reclamação", assunto: "UPA", quantidade: 25, orgao: "Saúde" },
  { tipo: "Elogio", assunto: "UPA", quantidade: 4, orgao: "Saúde" },
  { tipo: "Solicitação", assunto: "UPA", quantidade: 8, orgao: "Saúde" },

  // Assunto: Coleta de Lixo
  { tipo: "Denúncia", assunto: "Coleta de Lixo", quantidade: 15, orgao: "Inova Ambiental" },
  { tipo: "Reclamação", assunto: "Coleta de Lixo", quantidade: 6, orgao: "Inova Ambiental" },

  // Assunto: Fiscalização
  { tipo: "Denúncia", assunto: "Fiscalização de Estacionamento", quantidade: 30, orgao: "Segurança Pública" },
  { tipo: "Sugestão", assunto: "Fiscalização de Estacionamento", quantidade: 2, orgao: "Segurança Pública" },

  // Assunto: Outros
  { tipo: "Informação", assunto: "Outros", quantidade: 10, orgao: "Administração" },
  { tipo: "Elogio", assunto: "Outros", quantidade: 5, orgao: "Meio Ambiente" },
];

export const TIPOS_EIXO_X = ["Reclamação", "Solicitação", "Denúncia", "Elogio", "Sugestão", "Informação"];

export const ASSUNTOS_EIXO_Y = [
  "Iluminação Pública",
  "UPA",
  "Coleta de Lixo",
  "Fiscalização de Estacionamento",
  "Outros"
];