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
      <!-- Top architectural utility bar -->
      <div class="bg-navy-950 text-[11px] text-slate-300 border-b border-white/10 hidden md:block">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div class="flex items-center gap-2.5 truncate">
            <span class="relative flex h-2 w-2 shrink-0">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
            </span>
            <span class="font-bold tracking-[0.18em] text-cobalt-300 uppercase">{{ info.tagline }}</span>
            <span class="text-slate-600">/</span>
            <span class="truncate text-slate-300">{{ info.address }}</span>
          </div>
          <div class="flex items-center gap-4 shrink-0 font-medium">
            <a [href]="'tel:' + info.phoneRaw" class="inline-flex items-center gap-1.5 text-slate-200 hover:text-cobalt-300 transition-colors">
              <svg class="h-3 w-3 text-cobalt-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span class="tabular-nums">{{ info.phoneDisplay }}</span>
            </a>
            <span class="text-slate-700">|</span>
            <a [href]="'mailto:' + info.email" class="inline-flex items-center gap-1.5 text-slate-200 hover:text-cobalt-300 transition-colors">
              <svg class="h-3 w-3 text-cobalt-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{{ info.email }}</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Main Editorial Navbar -->
      <div
        class="w-full transition-all duration-300 border-b"
        [class]="
          isScrolled()
            ? 'bg-white/90 backdrop-blur-xl border-slate-200/90 shadow-sm'
            : 'bg-white/95 backdrop-blur-md border-slate-200/60'
        "
      >
        <nav
          aria-label="Main Navigation"
          class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6"
        >
          <!-- Brand Lockup -->
          <a routerLink="/" class="flex items-center gap-3 shrink-0 group">
            <div class="h-11 w-11 rounded-xl overflow-hidden border border-slate-200 bg-white p-0.5 shadow-sm ring-1 ring-navy-900/5 transition-transform duration-200 group-hover:scale-105">
              <img
                src="/images/logo.jpg"
                alt="De Novo IAS Official Logo"
                class="h-full w-full object-contain rounded-lg"
              />
            </div>
            <div class="leading-none">
              <span class="block text-xl font-extrabold tracking-tight text-navy-900">
                DE NOVO <span class="text-cobalt-600">IAS</span>
              </span>
              <span class="mt-1 block text-[9.5px] font-bold uppercase tracking-[0.22em] text-slate-500">
                Dream &middot; Prepare &middot; Serve
              </span>
            </div>
          </a>

          <!-- Center Navigation Pill Rail -->
          <ul class="hidden lg:flex items-center gap-1 rounded-full border border-slate-200/80 bg-paper-100/80 p-1">
            @for (link of navLinks; track link.path) {
              <li>
                <a
                  [routerLink]="link.path"
                  routerLinkActive="!bg-navy-900 !text-white !shadow-sm"
                  [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                  class="whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] font-semibold text-slate-600 hover:text-navy-900 hover:bg-white/80 transition-all duration-200 block"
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
                class="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-cobalt-200 bg-cobalt-50/70 px-4 py-2 text-xs font-bold text-cobalt-800 hover:bg-cobalt-100 transition-colors"
              >
                <span class="h-2 w-2 rounded-full bg-teal-500"></span>
                {{ auth.isAdmin() ? 'Admin Console' : 'Student Portal' }}
              </a>
              <button
                type="button"
                (click)="auth.logout('/')"
                class="whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-terracotta-700 hover:bg-terracotta-50 transition-colors"
              >
                Logout
              </button>
            } @else {
              <a
                routerLink="/login"
                class="whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-navy-900 hover:border-navy-300 hover:bg-paper-100 transition-all"
              >
                Student Login
              </a>
              <a
                routerLink="/register"
                class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-cobalt-600 px-5 py-2.5 text-xs font-bold text-white shadow-cobalt hover:bg-cobalt-500 transition-all"
              >
                Enroll Now
                <span aria-hidden="true">&rarr;</span>
              </a>
            }
          </div>

          <!-- Mobile Hamburger -->
          <button
            type="button"
            class="lg:hidden inline-flex items-center justify-center rounded-xl border border-slate-200 p-2.5 text-navy-900 hover:bg-paper-100 transition-colors"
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
          <div class="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5 shadow-xl">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="bg-navy-900 text-white font-bold"
                [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                (click)="mobileOpen.set(false)"
                class="block rounded-xl px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-paper-100 transition-colors"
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
                  class="w-full rounded-xl border border-terracotta-200 bg-terracotta-50 px-4 py-2.5 text-sm font-semibold text-terracotta-700"
                >
                  Logout
                </button>
              } @else {
                <a
                  routerLink="/login"
                  (click)="mobileOpen.set(false)"
                  class="w-full text-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-navy-900"
                >
                  Student Login
                </a>
                <a
                  routerLink="/register"
                  (click)="mobileOpen.set(false)"
                  class="w-full text-center rounded-xl bg-cobalt-600 px-4 py-2.5 text-sm font-bold text-white shadow-cobalt"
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
