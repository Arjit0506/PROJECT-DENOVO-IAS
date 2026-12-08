import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen navy-hero-gradient relative overflow-hidden flex items-center justify-center p-4 py-12">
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
          <h1 class="text-2xl font-extrabold text-navy-900 tracking-tight">Student Registration</h1>
          <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-cobalt-600">Dream &middot; Prepare &middot; Serve</p>
          <p class="text-sm text-slate-500">
            Create your De Novo IAS Student Portal account to access study materials
          </p>
        </div>

        @if (error()) {
          <div class="rounded-xl border border-terracotta-200 bg-terracotta-50 px-4 py-3 text-sm text-terracotta-800">
            {{ error() }}
          </div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Full Name</label>
            <input
              formControlName="name"
              placeholder="e.g. Anirudh Deshmukh"
              class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Email Address</label>
            <input
              formControlName="email"
              type="email"
              placeholder="you@example.com"
              class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Phone (Optional)</label>
              <input
                formControlName="phone"
                type="tel"
                placeholder="+91 8077874283"
                class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
              />
            </div>
            <div class="space-y-1.5">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Target CSE Year</label>
              <input
                formControlName="targetYear"
                placeholder="2028"
                class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Password (Min. 8 chars)</label>
            <input
              formControlName="password"
              type="password"
              placeholder="Create a strong password"
              class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
            />
          </div>

          <button
            type="submit"
            [disabled]="loading()"
            class="btn-primary w-full h-12"
          >
            {{ loading() ? 'Creating Account...' : 'Create Student Account' }}
          </button>
        </form>

        <div class="pt-3 border-t border-slate-100 text-center text-sm text-slate-600 space-y-2">
          <p>
            Already registered?
            <a routerLink="/login" class="font-bold text-cobalt-600 hover:text-cobalt-700 underline underline-offset-4">
              Sign In Here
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
export class RegisterComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    targetYear: ['2028'],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  ngOnInit() {
    this.seo.update('Student Registration', 'Register for the De Novo IAS Student Portal.');
  }

  onSubmit() {
    this.error.set(null);
    if (this.form.invalid) {
      this.error.set('Please fill all required fields (password must be at least 8 characters).');
      return;
    }

    this.loading.set(true);
    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/login'], { queryParams: { registered: 'true' } });
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.error || 'Registration failed.');
      },
    });
  }
}
