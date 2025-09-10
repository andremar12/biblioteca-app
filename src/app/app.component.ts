import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./layout/header/header.component";
import { SideBarMenuComponent } from "./layout/aside-menu/sidebar-menu.component";
import { FooterComponent } from "./layout/footer/footer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, SideBarMenuComponent, FooterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'biblioteca-app';
}
