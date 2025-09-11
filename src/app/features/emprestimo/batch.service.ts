import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BatchService {
  private apiURL = `${environment.apiBaseUrl}/batch`;
  http = inject(HttpClient);

  executarRelatorioEmprestimos(): Observable<Blob> {
    return this.http.post(`${this.apiURL}/relatorio-emprestimos`, {}, { responseType: 'blob' });
  }
}
