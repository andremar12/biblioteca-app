export interface AutorRequest {
  nome: string;
  nacionalidade?: string;   
  dataNascimento?: string;
  biografia?: string;
}

export interface AutorResponse {
  id: number;
  nome: string;
  nacionalidade?: string;
  dataNascimento?: string;
  biografia?: string;
}