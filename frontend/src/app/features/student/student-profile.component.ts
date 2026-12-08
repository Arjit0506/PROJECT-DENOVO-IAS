import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-extrabold text-navy-900 tracking-tight">My Account &amp; Profile</h2>
        <p class="text-sm text-slate-600 mt-1">
          Keep your contact details, target CSE attempt year, and password up to date.
        </p>
      </div>

      <div class="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card">
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          @if (error()) {
            <div class="rounded-xl border border-terracotta-200 bg-terracotta-50 px-4 py-3 text-sm text-terracotta-800">
              {{ error() }}
            </div>
          }
          @if (success()) {
            <div class="rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
              &#10003; {{ success() }}
            </div>
          }

          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Registered Email (Read-only)</label>
            <input
              [value]="email()"
              disabled
              class="flex h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-500"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Full Name</label>
              <input
                formControlName="name"
                class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20"
              />
            </div>
            <div class="space-y-1.5">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Phone Number</label>
              <input
                formControlName="phone"
                class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Target UPSC CSE Year</label>
            <input
              formControlName="targetYear"
              class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20"
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Optional Subject &amp; Academic Bio</label>
            <textarea
              formControlName="bio"
              rows="3"
              class="flex w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 py-2.5 text-sm text-navy-900 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20"
            ></textarea>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Change Password (leave blank to keep current)</label>
            <input
              formControlName="password"
              type="password"
              placeholder="Minimum 8 characters"
              class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20"
            />
          </div>

          <button
            type="submit"
            [disabled]="saving()"
            class="btn-primary"
          >
            {{ saving() ? 'Saving Changes...' : 'Save Profile' }}
          </button>
        </form>
      </div>
    </div>
  `,
})
export class StudentProfileComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(ApiService);
  private readonly auth = inject(AuthService);

  readonly email = signal('');
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly success = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: [''],
    targetYear: ['2027'],
    bio: [''],
    password: [''],
  });

  ngOnInit() {
    this.api.getStudentProfile().subscribe({
      next: ({ user }) => {
        this.email.set(user.email);
        this.form.patchValue({
          name: user.name,
          phone: user.phone || '',
          targetYear: user.targetYear || '2027',
          bio: user.bio || '',
        });
      },
      error: () => {},
    });
  }

  onSubmit() {
    this.error.set(null);
    this.success.set(null);
    if (this.form.invalid) {
      this.error.set('Please enter a valid name.');
      return;
    }

    this.saving.set(true);
    this.api.updateStudentProfile(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.saving.set(false);
        this.success.set(res.message || 'Profile updated successfully.');
        this.auth.updateStoredUser(res.user);
        this.form.patchValue({ password: '' });
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.error?.error || 'Failed to update profile.');
      },
    });
  }
}
