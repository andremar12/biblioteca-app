import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar-menu',
  template: `
  <aside class="w-64 h-screen bg-white shadow-lg border-r flex flex-col">
    <nav class="flex-1 p-4 space-y-2">
      <a [routerLink]="['/']" routerLinkActive="active"
         class="block px-3 py-2 rounded-lg transition hover:bg-blue-100">
        Início
      </a>
      <a [routerLink]="['/livros']" routerLinkActive="active"
         class="block px-3 py-2 rounded-lg transition hover:bg-blue-100">
        Livros
      </a>
      <a [routerLink]="['/autores']" routerLinkActive="active"
         class="block px-3 py-2 rounded-lg transition hover:bg-blue-100">
        Autores
      </a>
      <a [routerLink]="['/generos']" routerLinkActive="active"
         class="block px-3 py-2 rounded-lg transition hover:bg-blue-100">
        Gêneros
      </a>
      <a [routerLink]="['/alunos']" routerLinkActive="active"
         class="block px-3 py-2 rounded-lg transition hover:bg-blue-100">
        Alunos
      </a>
    </nav>
  </aside>
  `,
  styles: [`
    .active {
      @apply bg-blue-500 text-white;
    }
  `],
  imports: [RouterModule]
})
export class SideBarMenuComponent implements OnInit {


  constructor() { }

  ngOnInit() {
  }

}
