import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-access-denied',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen navy-hero-gradient flex items-center justify-center p-4">
      <div class="max-w-lg w-full rounded-3xl border border-gold-400/30 bg-white p-8 sm:p-10 text-center shadow-2xl space-y-6">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 border border-red-200 text-red-600 font-bold text-2xl">
          !
        </div>

        <div class="space-y-2">
          <span class="inline-block rounded-full bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-red-700 border border-red-200">
            Access Denied (403)
          </span>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-navy-900">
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
            <a routerLink="/login" class="rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-6 py-3 text-sm font-semibold text-navy-900 shadow-gold">
              Sign In Now
            </a>
          } @else {
            <a
              [routerLink]="auth.isAdmin() ? '/admin/dashboard' : '/student/dashboard'"
              class="rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-6 py-3 text-sm font-semibold text-navy-900 shadow-gold"
            >
              Go to My Dashboard
            </a>
          }
          <a routerLink="/" class="rounded-xl border border-navy-200 bg-white px-6 py-3 text-sm font-semibold text-navy-800 hover:bg-navy-50">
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
