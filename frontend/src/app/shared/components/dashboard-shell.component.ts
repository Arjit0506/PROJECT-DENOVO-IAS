import { Component, Input, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

export interface DashboardNavItem {
  path: string;
  label: string;
}

@Component({
  selector: 'app-dashboard-shell',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-slate-50 flex">
      <!-- Desktop Sidebar -->
      <aside class="hidden lg:block w-72 shrink-0 sticky top-0 h-screen bg-navy-900 text-slate-200">
        <div class="flex h-full flex-col">
          <div class="flex items-center justify-between px-5 py-5 border-b border-navy-800">
            <a routerLink="/" class="flex items-center gap-2.5">
              <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-navy-900 font-bold">
                DN
              </div>
              <div>
                <span class="block text-base font-extrabold text-white leading-none">
                  De Nova <span class="text-gold-400">IAS</span>
                </span>
                <span class="block text-[10px] font-semibold uppercase tracking-widest text-slate-400 mt-1">
                  {{ portalTitle }}
                </span>
              </div>
            </a>
          </div>

          <nav class="flex-1 overflow-y-auto px-3 py-5 space-y-1">
            @for (item of navItems; track item.path) {
              <a
                [routerLink]="item.path"
                routerLinkActive="bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-bold shadow-sm"
                class="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-navy-800 hover:text-white transition-all"
              >
                <span>{{ item.label }}</span>
              </a>
            }
          </nav>

          <div class="p-4 border-t border-navy-800 space-y-3">
            <div class="rounded-xl bg-navy-800/70 p-3">
              <p class="truncate text-sm font-semibold text-white">{{ auth.currentUser()?.name }}</p>
              <p class="truncate text-xs text-slate-400">{{ auth.currentUser()?.email }}</p>
              <span class="mt-2 inline-block rounded-full bg-gold-50 px-2.5 py-0.5 text-[10px] font-bold text-gold-800">
                {{ auth.currentUser()?.role }}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <a
                routerLink="/"
                class="text-center rounded-lg border border-navy-700 bg-navy-800 py-2 text-xs font-semibold text-slate-200 hover:bg-navy-700"
              >
                Website
              </a>
              <button
                type="button"
                (click)="auth.logout('/login')"
                class="rounded-lg border border-red-500/30 bg-red-500/10 py-2 text-xs font-semibold text-red-200 hover:bg-red-500/20"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

      <!-- Mobile Drawer -->
      @if (sidebarOpen()) {
        <div class="fixed inset-0 z-50 lg:hidden flex">
          <div class="fixed inset-0 bg-navy-900/60 backdrop-blur-sm" (click)="sidebarOpen.set(false)"></div>
          <aside class="relative z-10 w-72 max-w-[85vw] h-full bg-navy-900 text-slate-200 flex flex-col">
            <div class="flex items-center justify-between px-5 py-5 border-b border-navy-800">
              <span class="font-extrabold text-white">{{ portalTitle }}</span>
              <button type="button" (click)="sidebarOpen.set(false)" class="text-slate-300">&#10005;</button>
            </div>
            <nav class="flex-1 px-3 py-4 space-y-1">
              @for (item of navItems; track item.path) {
                <a
                  [routerLink]="item.path"
                  routerLinkActive="bg-gold-500 text-navy-900 font-bold"
                  (click)="sidebarOpen.set(false)"
                  class="block rounded-xl px-4 py-2.5 text-sm text-slate-300 hover:bg-navy-800"
                >
                  {{ item.label }}
                </a>
              }
            </nav>
            <div class="p-4 border-t border-navy-800">
              <button
                type="button"
                (click)="sidebarOpen.set(false); auth.logout('/login')"
                class="w-full rounded-lg bg-red-500/20 py-2 text-xs font-semibold text-red-200"
              >
                Logout
              </button>
            </div>
          </aside>
        </div>
      }

      <div class="flex-1 flex flex-col min-w-0">
        <header class="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 h-16 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <button
              type="button"
              (click)="sidebarOpen.set(true)"
              class="lg:hidden rounded-lg p-2 text-navy-800 hover:bg-slate-100"
              aria-label="Open menu"
            >
              &#9776;
            </button>
            <h1 class="text-base sm:text-lg font-bold text-navy-900">{{ portalTitle }}</h1>
          </div>
          <div class="flex items-center gap-3">
            <span class="hidden sm:inline text-xs font-medium text-slate-500">
              Signed in as <strong class="text-navy-800">{{ auth.currentUser()?.name }}</strong>
            </span>
            <span class="rounded-full bg-gold-50 border border-gold-300 px-3 py-0.5 text-xs font-bold text-gold-800">
              {{ auth.currentUser()?.role }}
            </span>
          </div>
        </header>

        <main class="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto animate-fade-up">
          <ng-content />
        </main>
      </div>
    </div>
  `,
})
export class DashboardShellComponent {
  @Input({ required: true }) portalTitle = '';
  @Input({ required: true }) navItems: DashboardNavItem[] = [];

  readonly auth = inject(AuthService);
  readonly sidebarOpen = signal(false);
}
