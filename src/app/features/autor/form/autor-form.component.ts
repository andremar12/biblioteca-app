import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AutorRequest, AutorResponse } from '../../../models/autor.model';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { AutorService } from '../autor.service';

@Component({
  selector: 'app-autor-form',
  templateUrl: './autor-form.component.html',
  imports: [SHARED_IMPORTS]
})
export class AutorFormComponent implements OnInit {
  fb = inject(FormBuilder);
  autorService = inject(AutorService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  loading = signal(false);
  isEdit = signal(false);
  autorId: number | null = null;

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.maxLength(100)]],
    biografia: ['', [Validators.maxLength(255)]],
    dataNascimento: [''],
    nacionalidade: ['']
  });

  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.autorId = +id;
      this.loadAutor(this.autorId);
    }
  }

  loadAutor(id: number) {
    this.loading.set(true);
    this.autorService.getById(id).subscribe({
      next: (autor: AutorResponse) => {
        this.form.patchValue({
          nome: autor.nome,
          biografia: autor.biografia,
          dataNascimento: autor.dataNascimento,
          nacionalidade: autor.nacionalidade
        });
      },
      error: (err) => console.error(err),
      complete: () => this.loading.set(false)
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    const request: AutorRequest = this.form.value as AutorRequest;
    this.loading.set(true);

    const obs = this.isEdit()
      ? this.autorService.update(this.autorId!, request)
      : this.autorService.create(request);

    obs.subscribe({
      next: () => this.router.navigate(['/autores']),
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      },
      complete: () => this.loading.set(false)
    });
  }

  cancel() {
    this.router.navigate(['/autores']);
  }
}