import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-access-denied',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen navy-hero-gradient relative overflow-hidden flex items-center justify-center p-4">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-55"></div>
      <div class="relative max-w-lg w-full rounded-3xl border border-white/15 bg-white p-8 sm:p-10 text-center shadow-2xl space-y-6">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-terracotta-50 border border-terracotta-200 text-terracotta-600 font-extrabold text-2xl">
          !
        </div>

        <div class="space-y-2">
          <span class="inline-block rounded-full bg-terracotta-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-terracotta-700 border border-terracotta-200">
            Access Denied (403)
          </span>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
            {{ isUnauthenticated() ? 'Authentication Required' : 'Unauthorized Role Access' }}
          </h1>
          <p class="text-sm text-slate-600 leading-relaxed">
            @if (isUnauthenticated()) {
              You must sign in with an authorized account to access this protected portal.
            } @else {
              This area requires {{ requiredRole() || 'authorized' }} privileges. Your current role ({{ auth.currentUser()?.role }}) does not have permission to view this route.
            }
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          @if (isUnauthenticated()) {
            <a routerLink="/login" class="btn-primary">
              Sign In Now
            </a>
          } @else {
            <a
              [routerLink]="auth.isAdmin() ? '/admin/dashboard' : '/student/dashboard'"
              class="btn-primary"
            >
              Go to My Dashboard
            </a>
          }
          <a routerLink="/" class="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-navy-900 hover:bg-paper-100 transition-colors">
            Public Home
          </a>
        </div>
      </div>
    </div>
  `,
})
export class AccessDeniedComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  readonly requiredRole = signal<string | null>(null);
  readonly isUnauthenticated = signal(true);

  ngOnInit() {
    this.seo.update('Access Denied', 'Unauthorized access.');
    const qp = this.route.snapshot.queryParamMap;
    this.requiredRole.set(qp.get('required'));
    this.isUnauthenticated.set(
      qp.get('reason') === 'unauthenticated' || !this.auth.isAuthenticated()
    );
  }
}
