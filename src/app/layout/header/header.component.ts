import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  template:`
    <header class="p-4 bg-blue-600 text-white">
      <h1 class="text-xl font-bold">Biblioteca Ajax</h1>
    </header>
  `
})
export class HeaderComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
