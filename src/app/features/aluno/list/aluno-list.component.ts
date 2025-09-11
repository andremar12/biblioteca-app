import { Component, computed, inject, input, Input, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { AlunoResponse } from '../../../models/aluno.model';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { AlunoService } from '../Aluno.service';

@Component({
  selector: 'app-aluno-list',
  templateUrl: './aluno-list.component.html',
  imports: [SHARED_IMPORTS, MatPaginatorModule],
})
export class AlunoListComponent implements OnInit {
  router = inject(Router);

  alunos = signal<AlunoResponse[]>([]);
  search = signal<string>('');
  loading = signal(false);
  error = signal<string | null>(null);

  page = signal(0);
  size = signal(5);
  totalPages = signal(0);
  totalElements = signal(0);
  constructor(private alunoService: AlunoService) {}

  ngOnInit(): void {
    this.loadAlunos();
  }

  loadAlunos() {
    this.loading.set(true);
    this.alunoService.getAllPaged(this.search(), this.page(), this.size()).subscribe({
      next: (data) => {
        this.alunos.set(data.content);
        this.totalPages.set(data.totalPages);
        this.totalElements.set(data.totalElements);
      },
      error: (err) => this.error.set(err?.message || 'Erro ao carregar alunos'),
      complete: () => this.loading.set(false)
    });
  }

 onPageChange(event: PageEvent) {
  this.page.set(event.pageIndex);
  this.size.set(event.pageSize);
  this.loadAlunos();
}

  edit(aluno: AlunoResponse) {
    this.router.navigate([`/alunos/${aluno.id}/update`]);
  }

  delete(id: number) {
    if (!confirm('Deseja realmente excluir este aluno?')) return;
    this.loading.set(true);
    this.alunoService.delete(id).subscribe({
      next: () => {
        this.loading.set(false);
        this.alunos.update(list => list.filter(g => g.id !== id));
      },
      error: () => {
        this.loading.set(false)
        this.loadAlunos()
      },
      complete: () => {
        this.loading.set(false)
        this.loadAlunos()
      }
    });
  }
}

