import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LivroRequest, LivroResponse } from '../../../models/livro.model';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { LivroService } from '../livro.service';
import { GeneroResponse } from '../../../models/genero.model';
import { AutorResponse } from '../../../models/autor.model';
import { AutorService } from '../../autor/autor.service';
import { GeneroService } from '../../genero/generoService.service';

@Component({
  selector: 'app-livro-form',
  templateUrl: './livro-form.component.html',
  imports: [SHARED_IMPORTS]
})
export class LivroFormComponent implements OnInit {
  fb = inject(FormBuilder);
  livroService = inject(LivroService);
  autorService = inject(AutorService);
  generoService = inject(GeneroService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  loading = signal(false);
  isEdit = signal(false);
  autores = signal<AutorResponse[]>([]);
  generos = signal<GeneroResponse[]>([]);

  livroId: number | null = null;

  form = this.fb.group({
  titulo: ['', [Validators.required, Validators.maxLength(200)]],
  autorId: [0, Validators.required],
  generoId: [0, Validators.required],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.livroId = +id;
      this.loadLivro(this.livroId);
    }
    this.loadGeneros();
    this.loadAutores();
  }

  loadLivro(id: number) {
    this.loading.set(true);
    this.livroService.getById(id).subscribe({
      next: (livro: LivroResponse) => {
        this.form.patchValue({
          titulo: livro.titulo,
          autorId: livro.autor.id ? livro.autor.id : null,
          generoId: livro.genero.id ? livro.genero.id : null
        });
      },
      error: (err) => console.error(err),
      complete: () => this.loading.set(false)
    });
  }

  loadGeneros() {
    this.loading.set(true);
    this.generoService.getAll().subscribe({
      next: (data) => {
        this.generos.set(data);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      },
      complete: () => this.loading.set(false)
    });
  }

  loadAutores() {
  this.loading.set(true);
  this.autorService.getAll().subscribe({
    next: (data) => {
      this.autores.set(data);
    },
    error: (err) => {
        console.error(err);
        this.loading.set(false);
    },
    complete: () => this.loading.set(false)
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    const request = {
      ...this.form.value,
      titulo: this.form.value.titulo ? this.form.value.titulo : '',
      autorId: this.form.value.autorId ? this.form.value.autorId : null,
      generoId: this.form.value.generoId ? this.form.value.generoId : null
    } as LivroRequest
    this.loading.set(true);

    const obs = this.isEdit()
      ? this.livroService.update(this.livroId!, request )
      : this.livroService.create(request);

    obs.subscribe({
      next: () => this.router.navigate(['/livros']),
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      },
      complete: () => this.loading.set(false)
    });
  }

  cancel() {
    this.router.navigate(['/livros']);
  }
}