import { Component, computed, inject, input, Input, OnInit, signal } from '@angular/core';
import { AutorResponse } from '../../../models/autor.model';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { Router } from '@angular/router';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { AutorService } from '../autor.service';

@Component({
  selector: 'app-autor-list',
  templateUrl: './autor-list.component.html',
  imports: [SHARED_IMPORTS, MatPaginatorModule],
})
export class AutorListComponent implements OnInit {
  router = inject(Router);

  autores = signal<AutorResponse[]>([]);
  search = signal<string>('');
  loading = signal(false);
  error = signal<string | null>(null);

  page = signal(0);
  size = signal(5);
  totalPages = signal(0);
  totalElements = signal(0);
  constructor(private autorService: AutorService) {}

  ngOnInit(): void {
    this.loadAutores();
  }

  loadAutores() {
    this.loading.set(true);
    this.autorService.getAllPaged(this.search(), this.page(), this.size()).subscribe({
      next: (data) => {
        this.autores.set(data.content);
        this.totalPages.set(data.totalPages);
        this.totalElements.set(data.totalElements);
      },
      error: (err) => this.error.set(err?.message || 'Erro ao carregar autores'),
      complete: () => this.loading.set(false)
    });
  }

 onPageChange(event: PageEvent) {
  this.page.set(event.pageIndex);
  this.size.set(event.pageSize);
  this.loadAutores();
}

  edit(autor: AutorResponse) {
    this.router.navigate([`/autores/${autor.id}/update`]);
  }

  delete(id: number) {
    if (!confirm('Deseja realmente excluir este autor?')) return;
    this.loading.set(true);
    this.autorService.delete(id).subscribe({
      next: () => {
        this.loading.set(false);
        this.autores.update(list => list.filter(g => g.id !== id));
      },
      error: () => {
        this.loading.set(false)
        this.loadAutores()
      },
      complete: () => {
        this.loading.set(false)
        this.loadAutores()
      }
    });
  }
}

