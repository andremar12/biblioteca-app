import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, take } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LivroRequest, LivroResponse } from '../../models/livro.model';
import { Page } from '../../models/page/page.interface';

@Injectable({ providedIn: 'root' })
export class LivroService {
  private apiURL = `${environment.apiBaseUrl}/livros`;
  http = inject(HttpClient);

  constructor() {}

  public getAll(): Observable<LivroResponse[]> {
    return this.http.get<LivroResponse[]>(`${this.apiURL}/all`).pipe(take(1));
  }

 public getAllPaged(titulo?: string, autorId?: number, page: number = 0, size: number = 10): Observable<Page<LivroResponse>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (titulo && titulo.trim()) {
      params = params.set('titulo', titulo.trim());
    }

    if (autorId != null) {
      params = params.set('autorId', autorId.toString());
    }

    return this.http
      .get<Page<LivroResponse>>(this.apiURL, { params })
      .pipe(take(1));
  }


  public getById(id: number): Observable<LivroResponse> {
    return this.http.get<LivroResponse>(`${this.apiURL}/${id}`).pipe(take(1));
  }

  public create(livro: LivroRequest): Observable<LivroResponse> {
    return this.http.post<LivroResponse>(this.apiURL, livro).pipe(take(1));
  }

  public update(id: number, livro: LivroRequest): Observable<LivroResponse> {
    return this.http.put<LivroResponse>(`${this.apiURL}/${id}`, livro).pipe(take(1));
  }
  public delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`).pipe(take(1));
  }
}
