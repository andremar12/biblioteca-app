import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { LivroResponse } from '../../../models/livro.model';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { Router } from '@angular/router';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { LivroService } from '../livro.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { FormControl } from '@angular/forms';
import { Observable, startWith, map } from 'rxjs';
import { AutorResponse } from '../../../models/autor.model';
import { AutorService } from '../../autor/autor.service';

@Component({
  selector: 'app-livro-list',
  templateUrl: './livro-list.component.html',
  imports: [
    SHARED_IMPORTS,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule
  ],
})
export class LivroListComponent implements OnInit {
  router = inject(Router);
  livroService = inject(LivroService);
  autorService = inject(AutorService);

  autores = signal<AutorResponse[]>([]);
  livros = signal<LivroResponse[]>([]);
  search = signal<string>('');
  loading = signal(false);
  error = signal<string | null>(null);

  page = signal(0);
  size = signal(5);
  totalPages = signal(0);
  totalElements = signal(0);

  autorControl = new FormControl<AutorResponse | null>(null);
  filteredAutores!: Observable<AutorResponse[]>;

  ngOnInit(): void {
    this.loadLivros();
    this.loadAutores();

    this.filteredAutores = this.autorControl.valueChanges.pipe(
      startWith(''),
      map(value => {
        const nome = typeof value === 'string' ? value : value?.nome;
        return nome ? this._filterAutores(nome) : this.autores();
      })
    );
  }

  private _filterAutores(value: string): AutorResponse[] {
    const filterValue = value.toLowerCase();
    return this.autores().filter(a => a.nome.toLowerCase().includes(filterValue));
  }

  loadLivros() {
    this.loading.set(true);
    const autorId = this.autorControl.value?.id;

    this.livroService.getAllPaged(this.search(), autorId, this.page(), this.size()).subscribe({
      next: (data) => {
        this.livros.set(data.content);
        this.totalPages.set(data.totalPages);
        this.totalElements.set(data.totalElements);
      },
      error: (err) => this.error.set(err?.message || 'Erro ao carregar livros'),
      complete: () => this.loading.set(false)
    });
  }

  loadAutores() {
    this.autorService.getAll().subscribe({
      next: (data) => this.autores.set(data),
      error: (err) => console.error(err)
    });
  }

  onPageChange(event: PageEvent) {
    this.page.set(event.pageIndex);
    this.size.set(event.pageSize);
    this.loadLivros();
  }

  displayAutor(autor: AutorResponse | null): string {
    return autor ? autor.nome : '';
  }

  edit(livro: LivroResponse) {
    this.router.navigate([`/livros/${livro.id}/update`]);
  }

  delete(id: number) {
    if (!confirm('Deseja realmente excluir este livro?')) return;
    this.loading.set(true);
    this.livroService.delete(id).subscribe({
      next: () => {
        this.loading.set(false);
        this.livros.update(list => list.filter(g => g.id !== id));
      },
      error: () => {
        this.loading.set(false)
        this.loadLivros()
      },
      complete: () => {
        this.loading.set(false)
        this.loadLivros()
      }
    });
  }
}
