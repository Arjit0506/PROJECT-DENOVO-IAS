import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar.component';
import { FooterComponent } from './footer.component';
import { ScrollToTopComponent } from './scroll-to-top.component';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, ScrollToTopComponent],
  template: `
    <div class="flex min-h-screen flex-col">
      <app-navbar />
      <main class="flex-1 animate-fade-up">
        <router-outlet />
      </main>
      <app-footer />
      <app-scroll-to-top />
    </div>
  `,
})
export class PublicLayoutComponent {}
