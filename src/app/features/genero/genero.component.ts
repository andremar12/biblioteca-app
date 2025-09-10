import { Component, inject, OnInit, signal } from '@angular/core';
import { GeneroListComponent } from "./list/genero-list.component";
import { SHARED_IMPORTS } from '../../shared/shared-imports';


@Component({
  selector: 'app-genero',
  templateUrl: './genero.component.html',
  imports: [SHARED_IMPORTS,GeneroListComponent]
})
export class GeneroComponent {
  constructor() { }
}
