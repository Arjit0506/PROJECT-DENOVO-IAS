import { Component, Input, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4" novalidate>
      @if (error()) {
        <div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {{ error() }}
        </div>
      }
      @if (success()) {
        <div class="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          &#10003; {{ success() }}
        </div>
      }

      <div [class]="compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'space-y-4'">
        <div class="space-y-1.5">
          <label class="block text-sm font-medium text-navy-800">Full Name</label>
          <input
            formControlName="name"
            placeholder="e.g. Aarav Sharma"
            class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block text-sm font-medium text-navy-800">Phone Number</label>
          <input
            formControlName="phone"
            type="tel"
            placeholder="+91 98765 43210"
            class="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
        </div>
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

      <div class="space-y-1.5">
        <label class="block text-sm font-medium text-navy-800">How can we guide you?</label>
        <textarea
          formControlName="message"
          [rows]="compact ? 3 : 4"
          placeholder="Share your target UPSC attempt year, preferred batch, or questions..."
          class="flex w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
        ></textarea>
      </div>

      <button
        type="submit"
        [disabled]="submitting()"
        class="w-full h-12 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-semibold shadow-gold hover:from-gold-400 hover:to-gold-300 disabled:opacity-50 transition-all"
      >
        {{ submitting() ? 'Sending Enquiry...' : 'Request Academic Counseling' }}
      </button>
    </form>
  `,
})
export class ContactFormComponent {
  @Input() compact = false;

  private readonly fb = inject(FormBuilder);
  private readonly api = inject(ApiService);

  readonly submitting = signal(false);
  readonly error = signal<string | null>(null);
  readonly success = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(7)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  onSubmit() {
    this.error.set(null);
    this.success.set(null);

    if (this.form.invalid) {
      this.error.set('Please fill all fields accurately (message min. 10 characters).');
      return;
    }

    this.submitting.set(true);
    this.api.submitContactQuery(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.success.set(
          res.message || 'Your enquiry has been received. Our counselor will reach out shortly.'
        );
        this.form.reset();
        this.submitting.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.error || 'Unable to submit your enquiry right now.');
        this.submitting.set(false);
      },
    });
  }
}
