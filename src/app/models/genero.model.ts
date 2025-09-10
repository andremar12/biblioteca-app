export interface GeneroRequest {
  nome: string;
  descricao?: string;
  ativo?: boolean;
}

export interface GeneroResponse {
  id: number;
  nome: string;
  descricao?: string;
  ativo?: boolean;
}