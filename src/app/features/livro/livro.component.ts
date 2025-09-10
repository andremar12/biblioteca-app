import { Component, inject, OnInit, signal } from '@angular/core';
import { LivroListComponent } from "./list/livro-list.component";
import { SHARED_IMPORTS } from '../../shared/shared-imports';


@Component({
  selector: 'app-livro',
  templateUrl: './livro.component.html',
  imports: [SHARED_IMPORTS, LivroListComponent]
})
export class LivroComponent {
  constructor() { }
}
