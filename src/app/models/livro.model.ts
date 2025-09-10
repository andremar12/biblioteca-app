import { AutorResponse } from './autor.model';
import { GeneroResponse } from './genero.model';

export interface LivroRequest {
  titulo: string;
  autorId: number;
  generoId: number;
}

export interface LivroResponse {
  id: number;
  titulo: string;
  autor: AutorResponse;
  genero: GeneroResponse;
}