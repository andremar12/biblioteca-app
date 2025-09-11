import { StatusEmprestimo } from "./enums/status-emprestimo.enum";

export interface EmprestimoRequest {
  alunoId: number;
  livroId: number;
  dataEmprestimo: string;           
  dataPrevistaDevolucao: string;    
  dataDevolucao?: string;            
  devolvido?: boolean;               
  status?: StatusEmprestimo;         
}

export interface EmprestimoResponse {
  id: number;
  alunoId: number;
  alunoNome: string;
  livroId: number;
  livroTitulo: string;
  dataEmprestimo: string;           
  dataPrevistaDevolucao: string;    
  dataDevolucao?: string;            
  devolvido: boolean;
  status: StatusEmprestimo;
}
