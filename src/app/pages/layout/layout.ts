import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { FooterComponent } from '../../shared/footer/footer';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-layout',
  imports: [ RouterOutlet, RouterLink, RouterLinkActive, FooterComponent],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  navOpen = false;

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout(event?: Event) {
    event?.preventDefault();
    this.authService.logout();
    this.closeNav();
    this.router.navigateByUrl('/');
  }

  toggleNav(event: Event) {
    event.preventDefault();
    this.navOpen = !this.navOpen;
  }

  closeNav() {
    this.navOpen = false;
  }
}
