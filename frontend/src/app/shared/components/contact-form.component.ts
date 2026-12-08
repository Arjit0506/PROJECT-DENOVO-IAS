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
        <div class="rounded-xl border border-terracotta-200 bg-terracotta-50 px-4 py-3 text-sm text-terracotta-800">
          {{ error() }}
        </div>
      }
      @if (success()) {
        <div class="rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
          &#10003; {{ success() }}
        </div>
      }

      <div [class]="compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'space-y-4'">
        <div class="space-y-1.5">
          <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Full Name</label>
          <input
            formControlName="name"
            placeholder="e.g. Aarav Sharma"
            class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">Phone Number</label>
          <input
            formControlName="phone"
            type="tel"
            placeholder="+91 98765 43210"
            class="flex h-11 w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
          />
        </div>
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

      <div class="space-y-1.5">
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">How can we guide you?</label>
        <textarea
          formControlName="message"
          [rows]="compact ? 3 : 4"
          placeholder="Share your target UPSC attempt year, preferred batch, or questions..."
          class="flex w-full rounded-xl border border-slate-200 bg-paper-50 px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20 transition-all"
        ></textarea>
      </div>

      <button
        type="submit"
        [disabled]="submitting()"
        class="btn-primary w-full h-12"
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
