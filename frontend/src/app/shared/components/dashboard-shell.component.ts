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
    <div class="min-h-screen bg-paper-100 flex">
      <!-- Desktop Sidebar -->
      <aside class="hidden lg:block w-72 shrink-0 sticky top-0 h-screen bg-navy-950 text-slate-200 border-r border-white/10">
        <div class="flex h-full flex-col">
          <div class="flex items-center justify-between px-5 py-5 border-b border-white/10">
            <a routerLink="/" class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt-600 text-white font-extrabold shadow-cobalt">
                DN
              </div>
              <div>
                <span class="block text-base font-extrabold text-white leading-none">
                  De Novo <span class="text-cobalt-400">IAS</span>
                </span>
                <span class="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mt-1">
                  {{ portalTitle }}
                </span>
              </div>
            </a>
          </div>

          <nav class="flex-1 overflow-y-auto px-3 py-5 space-y-1">
            @for (item of navItems; track item.path) {
              <a
                [routerLink]="item.path"
                routerLinkActive="bg-cobalt-600 text-white font-bold shadow-cobalt"
                class="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-all"
              >
                <span>{{ item.label }}</span>
              </a>
            }
          </nav>

          <div class="p-4 border-t border-white/10 space-y-3">
            <div class="rounded-xl bg-white/5 border border-white/10 p-3.5">
              <p class="truncate text-sm font-bold text-white">{{ auth.currentUser()?.name }}</p>
              <p class="truncate text-xs text-slate-400">{{ auth.currentUser()?.email }}</p>
              <span class="mt-2 inline-flex items-center gap-1.5 rounded-full bg-cobalt-500/20 border border-cobalt-400/30 px-2.5 py-0.5 text-[10px] font-bold text-cobalt-200">
                <span class="h-1.5 w-1.5 rounded-full bg-teal-400"></span>
                {{ auth.currentUser()?.role }}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <a
                routerLink="/"
                class="text-center rounded-lg border border-white/15 bg-white/5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors"
              >
                Website
              </a>
              <button
                type="button"
                (click)="auth.logout('/login')"
                class="rounded-lg border border-terracotta-400/30 bg-terracotta-500/15 py-2 text-xs font-semibold text-terracotta-200 hover:bg-terracotta-500/25 transition-colors"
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
          <div class="fixed inset-0 bg-navy-950/70 backdrop-blur-sm" (click)="sidebarOpen.set(false)"></div>
          <aside class="relative z-10 w-72 max-w-[85vw] h-full bg-navy-950 text-slate-200 flex flex-col border-r border-white/10">
            <div class="flex items-center justify-between px-5 py-5 border-b border-white/10">
              <span class="font-extrabold text-white">{{ portalTitle }}</span>
              <button type="button" (click)="sidebarOpen.set(false)" class="text-slate-300 hover:text-white">&#10005;</button>
            </div>
            <nav class="flex-1 px-3 py-4 space-y-1">
              @for (item of navItems; track item.path) {
                <a
                  [routerLink]="item.path"
                  routerLinkActive="bg-cobalt-600 text-white font-bold"
                  (click)="sidebarOpen.set(false)"
                  class="block rounded-xl px-4 py-2.5 text-sm text-slate-300 hover:bg-white/10"
                >
                  {{ item.label }}
                </a>
              }
            </nav>
            <div class="p-4 border-t border-white/10">
              <button
                type="button"
                (click)="sidebarOpen.set(false); auth.logout('/login')"
                class="w-full rounded-lg bg-terracotta-500/20 py-2 text-xs font-semibold text-terracotta-200"
              >
                Logout
              </button>
            </div>
          </aside>
        </div>
      }

      <div class="flex-1 flex flex-col min-w-0">
        <header class="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 px-4 sm:px-8 h-16 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <button
              type="button"
              (click)="sidebarOpen.set(true)"
              class="lg:hidden rounded-lg p-2 text-navy-900 hover:bg-paper-100"
              aria-label="Open menu"
            >
              &#9776;
            </button>
            <h1 class="text-base sm:text-lg font-extrabold text-navy-900">{{ portalTitle }}</h1>
          </div>
          <div class="flex items-center gap-3">
            <span class="hidden sm:inline text-xs font-medium text-slate-500">
              Signed in as <strong class="text-navy-900">{{ auth.currentUser()?.name }}</strong>
            </span>
            <span class="rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700">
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
