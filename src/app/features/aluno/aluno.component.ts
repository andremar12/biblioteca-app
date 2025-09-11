import { Component, inject, OnInit, signal } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared-imports';
import { AlunoListComponent } from './list/aluno-list.component';


@Component({
  selector: 'app-aluno',
  templateUrl: './aluno.component.html',
  imports: [SHARED_IMPORTS, AlunoListComponent]
})
export class AlunoComponent {
  constructor() { }
}
