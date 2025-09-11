import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, take } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AlunoRequest, AlunoResponse } from '../../models/aluno.model';
import { Page } from '../../models/page/page.interface';

@Injectable({ providedIn: 'root' })
export class AlunoService {
  private apiURL = `${environment.apiBaseUrl}/alunos`;
  http = inject(HttpClient);

  constructor() {}

  public getAll(): Observable<AlunoResponse[]> {
    return this.http.get<AlunoResponse[]>(`${this.apiURL}/all`).pipe(take(1));
  }

  public getAllPaged(search?: string, page: number = 0, size: number = 10): Observable<Page<AlunoResponse>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (search && search.trim()) {
      params = params.set('nome', search.trim());
    }

    return this.http
      .get<Page<AlunoResponse>>(this.apiURL, { params })
      .pipe(take(1));
  }


  public getById(id: number): Observable<AlunoResponse> {
    return this.http.get<AlunoResponse>(`${this.apiURL}/${id}`).pipe(take(1));
  }

  public create(aluno: AlunoRequest): Observable<AlunoResponse> {
    return this.http.post<AlunoResponse>(this.apiURL, aluno).pipe(take(1));
  }

  public update(id: number, aluno: AlunoRequest): Observable<AlunoResponse> {
    return this.http.put<AlunoResponse>(`${this.apiURL}/${id}`, aluno).pipe(take(1));
  }
  public delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`).pipe(take(1));
  }
}
