import { Component, computed, inject, input, Input, OnInit, signal } from '@angular/core';
import { GeneroResponse } from '../../../models/genero.model';
import { GeneroService } from '../generoService.service';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { Router } from '@angular/router';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-genero-list',
  templateUrl: './genero-list.component.html',
  imports: [SHARED_IMPORTS, MatPaginatorModule],
})
export class GeneroListComponent implements OnInit {
  router = inject(Router);

  generos = signal<GeneroResponse[]>([]);
  search = signal<string>('');
  loading = signal(false);
  error = signal<string | null>(null);

  page = signal(0);
  size = signal(5);
  totalPages = signal(0);
  totalElements = signal(0);
  constructor(private generoService: GeneroService) {}

  ngOnInit(): void {
    this.loadGeneros();
  }

  loadGeneros() {
    this.loading.set(true);
    this.generoService.getAllPaged(this.search(), this.page(), this.size()).subscribe({
      next: (data) => {
      this.generos.set(data.content);
      this.totalElements.set(data.totalElements);
      this.totalPages.set(data.totalPages);
      this.page.set(data.number);
      this.size.set(data.size); 
      },
      error: (err) => this.error.set(err?.message || 'Erro ao carregar gêneros'),
      complete: () => this.loading.set(false)
    });
  }

 onPageChange(event: PageEvent) {
  this.page.set(event.pageIndex);
  this.size.set(event.pageSize);
  this.loadGeneros();
}

  edit(genero: GeneroResponse) {
    this.router.navigate([`/generos/${genero.id}/update`]);
  }

  delete(id: number) {
    if (!confirm('Deseja realmente excluir este gênero?')) return;
    this.loading.set(true);
    this.generoService.delete(id).subscribe({
      next: () => {
        this.loading.set(false);
        this.generos.update(list => list.filter(g => g.id !== id));
      },
      error: () => {
        this.loading.set(false)
        this.loadGeneros()
      },
      complete: () => {
        this.loading.set(false)
        this.loadGeneros()
      }
    });
  }
}

