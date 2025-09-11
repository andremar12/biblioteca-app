import { Component, inject, OnInit, signal } from '@angular/core';
import { LivroListComponent } from "./list/livro-list.component";
import { SHARED_IMPORTS } from '../../shared/shared-imports';
import { BatchService } from '../emprestimo/batch.service';


@Component({
  selector: 'app-livro',
  templateUrl: './livro.component.html',
  imports: [SHARED_IMPORTS, LivroListComponent]
})
export class LivroComponent {
  batchService = inject(BatchService);
  constructor() { }

  downloadReport() {
   this.batchService.executarRelatorioEmprestimos().subscribe(blob => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relatorio_emprestimos.xlsx';
    a.click();
    window.URL.revokeObjectURL(url);
  });
  }
}
