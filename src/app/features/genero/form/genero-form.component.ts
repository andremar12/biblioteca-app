import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { GeneroService } from '../generoService.service';
import { ActivatedRoute, Router } from '@angular/router';
import { GeneroRequest, GeneroResponse } from '../../../models/genero.model';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';

@Component({
  selector: 'app-genero-form',
  templateUrl: './genero-form.component.html',
  imports: [SHARED_IMPORTS]
})
export class GeneroFormComponent implements OnInit {
  fb = inject(FormBuilder);
  generoService = inject(GeneroService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  loading = signal(false);
  isEdit = signal(false);
  generoId: number | null = null;

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.maxLength(100)]],
    descricao: [''],
    ativo: [true]
  });

  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.generoId = +id;
      this.loadGenero(this.generoId);
    }
  }

  loadGenero(id: number) {
    this.loading.set(true);
    this.generoService.getById(id).subscribe({
      next: (genero: GeneroResponse) => {
        this.form.patchValue({
          nome: genero.nome,
          descricao: genero.descricao,
          ativo: genero.ativo
        });
      },
      error: (err) => console.error(err),
      complete: () => this.loading.set(false)
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    const request: GeneroRequest = this.form.value as GeneroRequest;
    this.loading.set(true);

    const obs = this.isEdit()
      ? this.generoService.update(this.generoId!, request)
      : this.generoService.create(request);

    obs.subscribe({
      next: () => this.router.navigate(['/generos']),
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      },
      complete: () => this.loading.set(false)
    });
  }

  cancel() {
    this.router.navigate(['/generos']);
  }
}