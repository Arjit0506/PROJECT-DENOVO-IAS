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
    <div class="min-h-screen navy-hero-gradient flex items-center justify-center p-4">
      <div class="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-8 shadow-xl space-y-5">
        <div class="text-center space-y-2">
          <a routerLink="/" class="inline-block">
            <img
              src="/images/logo.jpg"
              alt="De Novo IAS Logo"
              class="mx-auto h-16 w-16 rounded-2xl object-contain border border-slate-200 p-1 shadow-sm"
            />
          </a>
          <h1 class="text-2xl font-extrabold text-navy-900">Portal Sign In</h1>
          <p class="text-xs font-bold uppercase tracking-widest text-gold-700">Dream &middot; Prepare &middot; Serve</p>
          <p class="text-sm text-slate-500">
            Access your De Novo IAS Student or Admin Dashboard
          </p>
        </div>

        @if (registered()) {
          <div class="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            Account created successfully! Please sign in with your credentials.
          </div>
        }

        @if (error()) {
          <div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {{ error() }}
          </div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          <div class="space-y-1.5">
            <label class="block text-sm font-medium text-navy-800">Email Address</label>
            <input
              formControlName="email"
              type="email"
              placeholder="aspirant@denovaias.com"
              class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-medium text-navy-800">Password</label>
            <input
              formControlName="password"
              type="password"
              placeholder="Enter your password"
              class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
          </div>

          <button
            type="submit"
            [disabled]="loading()"
            class="w-full h-12 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-semibold shadow-gold hover:from-gold-400 hover:to-gold-300 disabled:opacity-50"
          >
            {{ loading() ? 'Signing In...' : 'Sign In →' }}
          </button>
        </form>

        <div class="pt-2 text-center text-sm text-slate-600 space-y-2">
          <p>
            New to De Novo IAS?
            <a routerLink="/register" class="font-bold text-navy-800 hover:text-gold-600 underline underline-offset-4">
              Register as Student
            </a>
          </p>
          <p>
            <a routerLink="/" class="text-xs text-slate-500 hover:text-navy-800">&larr; Return to Public Website</a>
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
