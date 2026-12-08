import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen navy-hero-gradient relative overflow-hidden flex items-center justify-center p-4">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-55"></div>
      <div class="relative w-full max-w-md rounded-3xl border border-white/15 bg-white p-8 sm:p-9 shadow-2xl space-y-6">
        <div class="text-center space-y-2">
          <a routerLink="/" class="inline-block">
            <img
              src="/images/logo.jpg"
              alt="De Novo IAS Logo"
              class="mx-auto h-16 w-16 rounded-2xl object-contain border border-slate-200 p-1 shadow-sm"
            />
          </a>
          <h1 class="text-2xl font-extrabold text-navy-900 tracking-tight">Portal Sign In</h1>
          <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-cobalt-600">Dream &middot; Prepare &middot; Serve</p>
          <p class="text-sm text-slate-500">
            Access your De Novo IAS Student or Admin Dashboard
          </p>
        </div>

        @if (registered()) {
          <div class="rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
            Account created successfully! Please sign in with your credentials.
          </div>
        }

        @if (error()) {
          <div class="rounded-xl border border-terracotta-200 bg-terracotta-50 px-4 py-3 text-sm text-terracotta-800">
            {{ error() }}
          </div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Email Address</label>
            <input
              formControlName="email"
              type="email"
              placeholder="aspirant@denovaias.com"
              class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Password</label>
            <input
              formControlName="password"
              type="password"
              placeholder="Enter your password"
              class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
            />
          </div>

          <button
            type="submit"
            [disabled]="loading()"
            class="btn-primary w-full h-12"
          >
            {{ loading() ? 'Signing In...' : 'Sign In →' }}
          </button>
        </form>

        <div class="pt-3 border-t border-slate-100 text-center text-sm text-slate-600 space-y-2">
          <p>
            New to De Novo IAS?
            <a routerLink="/register" class="font-bold text-cobalt-600 hover:text-cobalt-700 underline underline-offset-4">
              Register as Student
            </a>
          </p>
          <p>
            <a routerLink="/" class="text-xs text-slate-500 hover:text-navy-900 transition-colors">&larr; Return to Public Website</a>
          </p>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly registered = signal(false);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  ngOnInit() {
    this.seo.update('Student & Admin Login', 'Sign in to De Novo IAS.');
    this.registered.set(this.route.snapshot.queryParamMap.get('registered') === 'true');
  }

  onSubmit() {
    this.error.set(null);
    if (this.form.invalid) {
      this.error.set('Please enter a valid email and password.');
      return;
    }

    this.loading.set(true);
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.router.navigateByUrl(
          res.user.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard'
        );
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.error || 'Invalid email or password.');
      },
    });
  }
}
