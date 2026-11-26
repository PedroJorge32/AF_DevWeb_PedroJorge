// Formato de uma transação (igual ao modelo Transacao da API).
export interface Transacao {
  _id?: string;
  descricao: string;
  valor: number;
  tipo: 'entrada' | 'saida';
  categoria: string;
  data: string; // ex.: "2026-11-25"
}

// Mesmas categorias da API, cada uma com sua cor (etiquetas, filtro e gráfico)
export const CORES_CATEGORIAS: Record<string, string> = {
  'Salário': '#2e7d32',
  'Alimentação': '#ef6c00',
  'Moradia': '#5d4037',
  'Transporte': '#1565c0',
  'Lazer': '#8e24aa',
  'Saúde': '#c62828',
  'Educação': '#00838f',
  'Outros': '#757575',
};

export const CATEGORIAS = Object.keys(CORES_CATEGORIAS);
