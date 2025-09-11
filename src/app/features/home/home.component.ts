import { Component, Inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [RouterModule],
})
export class HomeComponent {
  router = Inject(Router)
  constructor() { }
}
