import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { AlunoService } from '../Aluno.service';
import { AlunoRequest, AlunoResponse } from '../../../models/aluno.model';

@Component({
  selector: 'app-aluno-form',
  templateUrl: './aluno-form.component.html',
  imports: [SHARED_IMPORTS]
})
export class AlunoFormComponent implements OnInit {
  fb = inject(FormBuilder);
  alunoService = inject(AlunoService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  loading = signal(false);
  isEdit = signal(false);
  alunoId: number | null = null;

  form = this.fb.group({
    nome: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    matricula: ['', Validators.required],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.alunoId = +id;
      this.loadAluno(this.alunoId);
    }
  }

  loadAluno(id: number) {
    this.loading.set(true);
    this.alunoService.getById(id).subscribe({
      next: (aluno: AlunoResponse) => {
        this.form.patchValue({
          nome: aluno.nome,
          email: aluno.email,
          matricula: aluno.matricula
        });
      },
      error: (err) => console.error(err),
      complete: () => this.loading.set(false)
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    const request = { ...this.form.value } as AlunoRequest;
    this.loading.set(true);

    const obs = this.isEdit()
      ? this.alunoService.update(this.alunoId!, request)
      : this.alunoService.create(request);

    obs.subscribe({
      next: () => this.router.navigate(['/alunos']),
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      },
      complete: () => this.loading.set(false)
    });
  }

  cancel() {
    this.router.navigate(['/alunos']);
  }
}
