import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, take } from 'rxjs';
import { Page } from '../../../models/page/page.interface';
import { environment } from '../../../../environments/environment';
import { EmprestimoRequest, EmprestimoResponse } from '../../../models/emprestimo.model';

@Injectable({ providedIn: 'root' })
export class EmprestimoService {
  private apiURL = `${environment.apiBaseUrl}/emprestimos`;
  http = inject(HttpClient);

  constructor() {}

  public getAll(): Observable<EmprestimoResponse[]> {
    return this.http.get<EmprestimoResponse[]>(`${this.apiURL}/all`).pipe(take(1));
  }

 public getAllPaged(page: number = 0, size: number = 10): Observable<Page<EmprestimoResponse>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http
      .get<Page<EmprestimoResponse>>(this.apiURL, { params })
      .pipe(take(1));
  }

  public getById(id: number): Observable<EmprestimoResponse> {
    return this.http.get<EmprestimoResponse>(`${this.apiURL}/${id}`).pipe(take(1));
  }

  public create(emprestimo: EmprestimoRequest): Observable<EmprestimoResponse> {
    return this.http.post<EmprestimoResponse>(this.apiURL, emprestimo).pipe(take(1));
  }
}
