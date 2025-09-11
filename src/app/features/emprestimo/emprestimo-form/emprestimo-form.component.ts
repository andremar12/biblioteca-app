import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { LivroService } from '../../livro/livro.service';
import { EmprestimoService } from './emprestimo.service';
import { AlunoService } from '../../aluno/Aluno.service';
import { EmprestimoRequest } from '../../../models/emprestimo.model';
import { StatusEmprestimo } from '../../../models/enums/status-emprestimo.enum';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-emprestimo-form',
  templateUrl: './emprestimo-form.component.html',
  imports: [SHARED_IMPORTS]
})
export class EmprestimoFormComponent implements OnInit {
  fb = inject(FormBuilder);
  emprestimoService = inject(EmprestimoService);
  alunoService = inject(AlunoService);
  livroService = inject(LivroService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  loading = signal(false);

  alunos = signal<any[]>([]);
  livros = signal<any[]>([]);
  dataAtual = signal(new Date().toISOString().split('T')[0]);

  form = this.fb.group({
    alunoId: [null, [Validators.required]],
    livroId: [null, [Validators.required]],
    dataEmprestimo: [this.dataAtual(), [Validators.required]],
    dataPrevistaDevolucao: [null, [Validators.required]],
    status: ['EM_DIA']
  });

  ngOnInit(): void {
    this.loadAlunos();
    this.loadLivros();

    const livroId = this.route.snapshot.paramMap.get('livroId');
    if (livroId) {
      this.form.patchValue({ livroId: +livroId as unknown as null });
    }
  }

  loadAlunos() {
    this.alunoService.getAll().subscribe({ next: data => this.alunos.set(data) });
  }

  loadLivros() {
    this.livroService.getAll().subscribe({ next: data => this.livros.set(data) });
  }

  onSubmit() {
    if (this.form.invalid) return;

    const raw = this.form.value;

    const request: EmprestimoRequest = {
      alunoId: raw.alunoId!,
      livroId: raw.livroId!,
      dataEmprestimo: this.toDateString(raw.dataEmprestimo ?? new Date()),
      dataPrevistaDevolucao: this.toDateString(raw.dataPrevistaDevolucao!),
      status: raw.status as StatusEmprestimo
    };

    console.log(request);

    this.loading.set(true);

    this.emprestimoService.create(request).subscribe({
      next: () => {
        this.router.navigate(['/emprestimos']);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
      complete: () => this.loading.set(false)
    });
  }

  private toDateString(date: any): string {
    if (!date) return '';
    if (typeof date === 'string') return date;
    return new Date(date).toISOString().split('T')[0];
  }

  cancel() {
    this.router.navigate(['/emprestimos']);
  }
}
