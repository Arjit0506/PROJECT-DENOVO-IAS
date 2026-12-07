import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { INSTITUTE_INFO } from '../../core/data/seed-data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="sticky top-0 z-40 w-full">
      <!-- Top utility bar -->
      <div class="bg-navy-900 text-[11px] text-slate-300 border-b border-gold-500/20 hidden md:block">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div class="flex items-center gap-2.5 truncate">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-gold-400 shrink-0"></span>
            <span class="font-bold tracking-[0.16em] text-gold-300 uppercase">{{ info.tagline }}</span>
            <span class="text-slate-500">|</span>
            <span class="truncate text-slate-300">{{ info.address }}</span>
          </div>
          <div class="flex items-center gap-4 shrink-0 font-medium">
            <a [href]="'tel:' + info.phoneRaw" class="inline-flex items-center gap-1.5 text-slate-200 hover:text-gold-300 transition-colors">
              <svg class="h-3 w-3 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>{{ info.phoneDisplay }}</span>
            </a>
            <span class="text-navy-700">|</span>
            <a [href]="'mailto:' + info.email" class="inline-flex items-center gap-1.5 text-slate-200 hover:text-gold-300 transition-colors">
              <svg class="h-3 w-3 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{{ info.email }}</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Main Executive Navbar -->
      <div
        class="w-full transition-all duration-300 border-b"
        [class]="
          isScrolled()
            ? 'bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-md'
            : 'bg-white border-slate-100 shadow-sm'
        "
      >
        <nav
          aria-label="Main Navigation"
          class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6"
        >
          <!-- Official Brand -->
          <a routerLink="/" class="flex items-center gap-3 shrink-0 group">
            <div class="h-12 w-12 rounded-xl overflow-hidden border border-gold-300/70 bg-white p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
              <img
                src="/images/logo.jpg"
                alt="De Novo IAS Official Logo"
                class="h-full w-full object-contain"
              />
            </div>
            <div class="leading-none">
              <span class="block text-xl font-extrabold tracking-tight text-navy-900">
                DE NOVO <span class="text-gold-600">IAS</span>
              </span>
              <span class="mt-1 block text-[9.5px] font-bold uppercase tracking-[0.22em] text-navy-600">
                Dream &middot; Prepare &middot; Serve
              </span>
            </div>
          </a>

          <!-- Clean Single-Row Center Links -->
          <ul class="hidden lg:flex items-center gap-1.5">
            @for (link of navLinks; track link.path) {
              <li>
                <a
                  [routerLink]="link.path"
                  routerLinkActive="!text-navy-900 !font-bold after:scale-x-100 bg-navy-50/70"
                  [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                  class="relative whitespace-nowrap px-3.5 py-2 rounded-lg text-[13.5px] font-semibold text-slate-600 hover:text-navy-900 hover:bg-slate-50 transition-all after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-1 after:h-[2px] after:rounded-full after:bg-gold-500 after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100"
                >
                  {{ link.label }}
                </a>
              </li>
            }
          </ul>

          <!-- Right Actions -->
          <div class="hidden lg:flex items-center gap-2.5 shrink-0">
            @if (auth.isAuthenticated()) {
              <a
                [routerLink]="auth.isAdmin() ? '/admin/dashboard' : '/student/dashboard'"
                class="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-navy-200 bg-navy-50/60 px-4 py-2.5 text-xs font-bold text-navy-900 hover:bg-navy-100 transition-colors"
              >
                <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
                {{ auth.isAdmin() ? 'Admin Console' : 'Student Portal' }}
              </a>
              <button
                type="button"
                (click)="auth.logout('/')"
                class="whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors"
              >
                Logout
              </button>
            } @else {
              <a
                routerLink="/login"
                class="whitespace-nowrap rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs font-bold text-navy-800 hover:border-navy-300 hover:bg-navy-50 transition-all"
              >
                Student Login
              </a>
              <a
                routerLink="/register"
                class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-xs font-extrabold text-navy-900 shadow-gold hover:from-gold-400 hover:to-gold-300 transition-all"
              >
                Enroll Now
                <span aria-hidden="true">&rarr;</span>
              </a>
            }
          </div>

          <!-- Mobile Hamburger -->
          <button
            type="button"
            class="lg:hidden inline-flex items-center justify-center rounded-xl border border-slate-200 p-2.5 text-navy-800 hover:bg-navy-50 transition-colors"
            (click)="mobileOpen.set(!mobileOpen())"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="Toggle navigation menu"
          >
            @if (mobileOpen()) {
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            } @else {
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            }
          </button>
        </nav>

        <!-- Mobile Drawer -->
        @if (mobileOpen()) {
          <div class="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="bg-navy-900 text-white font-bold"
                [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                (click)="mobileOpen.set(false)"
                class="block rounded-xl px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50 transition-colors"
              >
                {{ link.label }}
              </a>
            }

            <div class="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
              @if (auth.isAuthenticated()) {
                <a
                  [routerLink]="auth.isAdmin() ? '/admin/dashboard' : '/student/dashboard'"
                  (click)="mobileOpen.set(false)"
                  class="w-full text-center rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white"
                >
                  {{ auth.isAdmin() ? 'Go to Admin Console' : 'Go to Student Portal' }}
                </a>
                <button
                  type="button"
                  (click)="mobileOpen.set(false); auth.logout('/')"
                  class="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600"
                >
                  Logout
                </button>
              } @else {
                <a
                  routerLink="/login"
                  (click)="mobileOpen.set(false)"
                  class="w-full text-center rounded-xl border border-navy-200 px-4 py-2.5 text-sm font-bold text-navy-800"
                >
                  Student Login
                </a>
                <a
                  routerLink="/register"
                  (click)="mobileOpen.set(false)"
                  class="w-full text-center rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2.5 text-sm font-extrabold text-navy-900 shadow-gold"
                >
                  Enroll Now &rarr;
                </a>
              }
            </div>
          </div>
        }
      </div>
    </header>
  `,
})
export class NavbarComponent {
  readonly auth = inject(AuthService);
  readonly info = INSTITUTE_INFO;
  readonly mobileOpen = signal(false);
  readonly isScrolled = signal(false);

  readonly navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/courses', label: 'Courses & Fees' },
    { path: '/faculty', label: 'Faculty' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }
}
