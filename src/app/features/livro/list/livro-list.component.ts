import { Component, computed, inject, input, Input, OnInit, signal } from '@angular/core';
import { LivroResponse } from '../../../models/livro.model';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { Router } from '@angular/router';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { LivroService } from '../livro.service';

@Component({
  selector: 'app-livro-list',
  templateUrl: './livro-list.component.html',
  imports: [SHARED_IMPORTS, MatPaginatorModule],
})
export class LivroListComponent implements OnInit {
  router = inject(Router);

  livros = signal<LivroResponse[]>([]);
  search = signal<string>('');
  loading = signal(false);
  error = signal<string | null>(null);

  page = signal(0);
  size = signal(5);
  totalPages = signal(0);
  totalElements = signal(0);
  constructor(private livroService: LivroService) {}

  ngOnInit(): void {
    this.loadLivros();
  }

  loadLivros() {
    this.loading.set(true);
    this.livroService.getAllPaged(this.search(), this.page(), this.size()).subscribe({
      next: (data) => {
        this.livros.set(data.content);
        this.totalPages.set(data.totalPages);
        this.totalElements.set(data.totalElements);
      },
      error: (err) => this.error.set(err?.message || 'Erro ao carregar livros'),
      complete: () => this.loading.set(false)
    });
  }

 onPageChange(event: PageEvent) {
  this.page.set(event.pageIndex);
  this.size.set(event.pageSize);
  this.loadLivros();
}

  edit(livro: LivroResponse) {
    this.router.navigate([`/livros/${livro.id}/update`]);
  }

  delete(id: number) {
    if (!confirm('Deseja realmente excluir este livro?')) return;
    this.loading.set(true);
    this.livroService.delete(id).subscribe({
      next: () => this.livros.update(list => list.filter(g => g.id !== id)),
      error: (err) => alert(err?.message || 'Erro ao excluir'),
      complete: () => this.loading.set(false)
    });
  }
}

