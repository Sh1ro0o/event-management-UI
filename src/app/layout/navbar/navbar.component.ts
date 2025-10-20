import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { APP_ROUTES } from '../../../routes/ROUTES';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  isMenuOpen = false;
  appRoutes = APP_ROUTES;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
