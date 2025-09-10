import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, take } from 'rxjs';
import { environment } from '../../../environments/environment';
import { GeneroRequest, GeneroResponse } from '../../models/genero.model';
import { Page } from '../../models/page/page.interface';

@Injectable({ providedIn: 'root' })
export class GeneroService {
  private apiURL = `${environment.apiBaseUrl}/generos`;
  http = inject(HttpClient);

  constructor() {}

  public getAll(): Observable<GeneroResponse[]> {
    return this.http.get<GeneroResponse[]>(`${this.apiURL}/all`).pipe(take(1));
  }

  public getAllPaged(search?: string, page: number = 0, size: number = 10): Observable<Page<GeneroResponse>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (search && search.trim()) {
      params = params.set('nome', search.trim());
    }

    return this.http
      .get<Page<GeneroResponse>>(this.apiURL, { params })
      .pipe(take(1));
  }


  public getById(id: number): Observable<GeneroResponse> {
    return this.http.get<GeneroResponse>(`${this.apiURL}/${id}`).pipe(take(1));
  }

  public create(genero: GeneroRequest): Observable<GeneroResponse> {
    return this.http.post<GeneroResponse>(this.apiURL, genero).pipe(take(1));
  }

  public update(id: number, genero: GeneroRequest): Observable<GeneroResponse> {
    return this.http.put<GeneroResponse>(`${this.apiURL}/${id}`, genero).pipe(take(1));
  }
  public delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`).pipe(take(1));
  }
}
