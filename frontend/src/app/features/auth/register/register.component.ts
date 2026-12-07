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
    <div class="min-h-screen navy-hero-gradient flex items-center justify-center p-4 py-12">
      <div class="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-8 shadow-xl space-y-5">
        <div class="text-center space-y-2">
          <a routerLink="/" class="inline-block">
            <img
              src="/images/logo.jpg"
              alt="De Novo IAS Logo"
              class="mx-auto h-16 w-16 rounded-2xl object-contain border border-slate-200 p-1 shadow-sm"
            />
          </a>
          <h1 class="text-2xl font-extrabold text-navy-900">Student Registration</h1>
          <p class="text-xs font-bold uppercase tracking-widest text-gold-700">Dream &middot; Prepare &middot; Serve</p>
          <p class="text-sm text-slate-500">
            Create your De Novo IAS Student Portal account to access study materials
          </p>
        </div>

        @if (error()) {
          <div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {{ error() }}
          </div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          <div class="space-y-1.5">
            <label class="block text-sm font-medium text-navy-800">Full Name</label>
            <input
              formControlName="name"
              placeholder="e.g. Anirudh Deshmukh"
              class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-medium text-navy-800">Email Address</label>
            <input
              formControlName="email"
              type="email"
              placeholder="you@example.com"
              class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="block text-sm font-medium text-navy-800">Phone (Optional)</label>
              <input
                formControlName="phone"
                type="tel"
                placeholder="+91 8077874283"
                class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>
            <div class="space-y-1.5">
              <label class="block text-sm font-medium text-navy-800">Target CSE Year</label>
              <input
                formControlName="targetYear"
                placeholder="2028"
                class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-medium text-navy-800">Password (Min. 8 characters)</label>
            <input
              formControlName="password"
              type="password"
              placeholder="Create a strong password"
              class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
          </div>

          <button
            type="submit"
            [disabled]="loading()"
            class="w-full h-12 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-semibold shadow-gold hover:from-gold-400 hover:to-gold-300 disabled:opacity-50"
          >
            {{ loading() ? 'Creating Account...' : 'Create Student Account' }}
          </button>
        </form>

        <div class="pt-2 text-center text-sm text-slate-600 space-y-2">
          <p>
            Already registered?
            <a routerLink="/login" class="font-bold text-navy-800 hover:text-gold-600 underline underline-offset-4">
              Sign In Here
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
