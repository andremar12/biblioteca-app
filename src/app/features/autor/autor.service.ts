import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, take } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AutorRequest, AutorResponse } from '../../models/autor.model';
import { Page } from '../../models/page/page.interface';

@Injectable({ providedIn: 'root' })
export class AutorService {
  private apiURL = `${environment.apiBaseUrl}/autores`;
  http = inject(HttpClient);

  constructor() {}

  public getAll(): Observable<AutorResponse[]> {
    return this.http.get<AutorResponse[]>(`${this.apiURL}/all`).pipe(take(1));
  }

  public getAllPaged(search?: string, page: number = 0, size: number = 10): Observable<Page<AutorResponse>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (search && search.trim()) {
      params = params.set('nome', search.trim());
    }

    return this.http
      .get<Page<AutorResponse>>(this.apiURL, { params })
      .pipe(take(1));
  }


  public getById(id: number): Observable<AutorResponse> {
    return this.http.get<AutorResponse>(`${this.apiURL}/${id}`).pipe(take(1));
  }

  public create(autor: AutorRequest): Observable<AutorResponse> {
    return this.http.post<AutorResponse>(this.apiURL, autor).pipe(take(1));
  }

  public update(id: number, autor: AutorRequest): Observable<AutorResponse> {
    return this.http.put<AutorResponse>(`${this.apiURL}/${id}`, autor).pipe(take(1));
  }
  public delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`).pipe(take(1));
  }
}
