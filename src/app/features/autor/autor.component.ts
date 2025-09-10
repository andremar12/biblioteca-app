import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared-imports';
import { AutorListComponent } from "./list/autor-list.component";

@Component({
  selector: 'app-autor',
  templateUrl: './autor.component.html',
  imports: [SHARED_IMPORTS, AutorListComponent]
})
export class AutorComponent {

  constructor() { }


}
