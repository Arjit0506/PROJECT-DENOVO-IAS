import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Testimonial } from '../../core/models/academy.models';

@Component({
  selector: 'app-admin-testimonials',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 class="text-2xl font-extrabold text-navy-900 tracking-tight">Testimonials Management</h2>
          <p class="text-sm text-slate-600 mt-1">Manage student testimonials displayed on the Home Page and Success Stories carousel.</p>
        </div>
        <button
          type="button"
          (click)="openCreate()"
          class="btn-primary px-5 py-2.5"
        >
          + Add Testimonial
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        @for (item of items(); track item._id) {
          <div class="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="font-extrabold text-navy-900">{{ item.studentName }}</h3>
                <span class="mt-1 inline-block rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700 tabular-nums">
                  {{ item.rank || 'Aspirant' }} &bull; {{ item.rating || 5 }}/5
                </span>
              </div>
              <div class="space-x-1.5">
                <button type="button" (click)="openEdit(item)" class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-paper-100">Edit</button>
                <button type="button" (click)="remove(item._id)" class="rounded-lg bg-terracotta-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-terracotta-700">Delete</button>
              </div>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">&ldquo;{{ item.message }}&rdquo;</p>
            @if (item.course) {
              <p class="text-xs text-slate-400">Program: {{ item.course }}</p>
            }
          </div>
        }
      </div>

      @if (modalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 backdrop-blur-sm p-4">
          <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-extrabold text-navy-900">{{ editing() ? 'Edit Testimonial' : 'Add Testimonial' }}</h3>
              <button type="button" (click)="modalOpen.set(false)" class="text-slate-400 hover:text-navy-900 font-bold">&#10005;</button>
            </div>
            @if (error()) {
              <div class="rounded-lg border border-terracotta-200 bg-terracotta-50 px-3 py-2 text-xs text-terracotta-800">{{ error() }}</div>
            }
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Student Name</label>
                <input [(ngModel)]="form.studentName" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Rank / Batch</label>
                  <input [(ngModel)]="form.rank" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Rating (1-5)</label>
                  <input [(ngModel)]="form.rating" type="number" min="1" max="5" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Course</label>
                <input [(ngModel)]="form.course" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Testimonial Message</label>
                <textarea [(ngModel)]="form.message" rows="4" class="w-full rounded-xl border border-slate-200 p-3 text-sm"></textarea>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" (click)="modalOpen.set(false)" class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="button" (click)="save()" [disabled]="saving()" class="rounded-xl bg-cobalt-600 px-4 py-2 text-xs font-bold text-white hover:bg-cobalt-500">
                {{ saving() ? 'Saving...' : editing() ? 'Update Testimonial' : 'Publish Testimonial' }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminTestimonialsComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly items = signal<Testimonial[]>([]);
  readonly modalOpen = signal(false);
  readonly editing = signal<Testimonial | null>(null);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  form = {
    studentName: '',
    message: '',
    rank: 'UPSC Aspirant',
    course: 'UPSC Foundation Program',
    rating: 5,
  };

  ngOnInit() {
    this.api.getTestimonials(false).subscribe({ next: (items) => this.items.set(items), error: () => {} });
  }

  openCreate() {
    this.editing.set(null);
    this.error.set(null);
    this.form = { studentName: '', message: '', rank: 'UPSC Aspirant', course: 'UPSC Foundation Program', rating: 5 };
    this.modalOpen.set(true);
  }

  openEdit(item: Testimonial) {
    this.editing.set(item);
    this.error.set(null);
    this.form = {
      studentName: item.studentName,
      message: item.message,
      rank: item.rank || '',
      course: item.course || '',
      rating: item.rating || 5,
    };
    this.modalOpen.set(true);
  }

  save() {
    this.error.set(null);
    this.saving.set(true);
    const current = this.editing();
    const req$ = current
      ? this.api.updateTestimonial(current._id, this.form)
      : this.api.createTestimonial(this.form);

    req$.subscribe({
      next: ({ testimonial }) => {
        if (current) {
          this.items.update((list) => list.map((i) => (i._id === current._id ? testimonial : i)));
        } else {
          this.items.update((list) => [testimonial, ...list]);
        }
        this.saving.set(false);
        this.modalOpen.set(false);
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.error?.error || 'Failed to save testimonial.');
      },
    });
  }

  remove(id: string) {
    if (!confirm('Delete this testimonial?')) return;
    this.api.deleteTestimonial(id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i._id !== id)),
    });
  }
}
