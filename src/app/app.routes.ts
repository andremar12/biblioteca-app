import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'generos', 
    loadComponent: () => import('./features/genero/genero.component')
      .then(m => m.GeneroComponent) 
  },
  { 
    path: 'generos/new', 
    loadComponent: () => import('./features/genero/form/genero-form.component')
      .then(m => m.GeneroFormComponent) 
  },
  { 
    path: 'generos/:id/update', 
    loadComponent: () => import('./features/genero/form/genero-form.component')
      .then(m => m.GeneroFormComponent) 
  },
  {
    path: 'autores',
    loadComponent: () => import('./features/autor/autor.component')
      .then(m => m.AutorComponent)
  },
  {
    path: 'autores/new',
    loadComponent: () => import('./features/autor/form/autor-form.component')
      .then(m => m.AutorFormComponent)
  },
  {
    path: 'autores/:id/update',
    loadComponent: () => import('./features/autor/form/autor-form.component')
      .then(m => m.AutorFormComponent)
  },
  {
    path: 'livros',
    loadComponent: () => import('./features/livro/livro.component')
      .then(m => m.LivroComponent)
  },
  {
    path: 'livros/new',
    loadComponent: () => import('./features/livro/form/livro-form.component')
      .then(m => m.LivroFormComponent)
  },
  {
    path: 'livros/:id/update',
    loadComponent: () => import('./features/livro/form/livro-form.component')
      .then(m => m.LivroFormComponent)
  },
  {
    path: '**',
    redirectTo: 'generos'
  }
];
