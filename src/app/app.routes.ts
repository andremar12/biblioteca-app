import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component')
      .then(m => m.HomeComponent)
  },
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
    path: 'alunos',
    loadComponent: () => import('./features/aluno/aluno.component')
      .then(m => m.AlunoComponent)
  },
  {
    path: 'alunos/new',
    loadComponent: () => import('./features/aluno/form/aluno-form.component')
      .then(m => m.AlunoFormComponent)
  },
  {
    path: 'alunos/:id/update',
    loadComponent: () => import('./features/aluno/form/aluno-form.component')
      .then(m => m.AlunoFormComponent)
  },
  // {
  //   path: 'emprestimos',
  //   loadComponent: () => import('./features/livro/emprestimo/emprestimo.component')
  //     .then(m => m.EmprestimoComponent)
  // },
  {
    path: 'emprestimos/new/:livroId',
    loadComponent: () => import('./features/emprestimo/emprestimo-form/emprestimo-form.component')
      .then(m => m.EmprestimoFormComponent)
  },
  {
    path: '**',
    redirectTo: 'livros'
  }
];
