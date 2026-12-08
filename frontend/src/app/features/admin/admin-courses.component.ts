import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Course } from '../../core/models/academy.models';

@Component({
  selector: 'app-admin-courses',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 class="text-2xl font-extrabold text-navy-900 tracking-tight">Course Management</h2>
          <p class="text-sm text-slate-600 mt-1">Manage UPSC Foundation, Prelims, Mains, and Interview Guidance cohorts.</p>
        </div>
        <button
          type="button"
          (click)="openCreate()"
          class="btn-primary px-5 py-2.5"
        >
          + Add Course
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        @for (course of courses(); track course._id) {
          <div class="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-4 shadow-sm">
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700">
                  {{ course.category || 'UPSC CSE' }}
                </span>
                <span class="text-xs font-semibold text-slate-500">{{ course.duration }}</span>
              </div>
              <h3 class="text-lg font-extrabold text-navy-900">{{ course.title }}</h3>
              <p class="text-sm text-slate-600">{{ course.description }}</p>
            </div>
            <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span class="text-xs font-extrabold text-navy-900 tabular-nums">{{ course.fee || 'Standard Fee' }}</span>
              <div class="space-x-2">
                <button
                  type="button"
                  (click)="openEdit(course)"
                  class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-paper-100"
                >
                  Edit
                </button>
                <button
                  type="button"
                  (click)="remove(course._id)"
                  class="rounded-lg bg-terracotta-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-terracotta-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        }
      </div>

      @if (modalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 backdrop-blur-sm p-4">
          <div class="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-extrabold text-navy-900">{{ editing() ? 'Edit Course' : 'Create New Course' }}</h3>
              <button type="button" (click)="modalOpen.set(false)" class="text-slate-400 hover:text-navy-900 font-bold">&#10005;</button>
            </div>

            @if (error()) {
              <div class="rounded-lg border border-terracotta-200 bg-terracotta-50 px-3 py-2 text-xs text-terracotta-800">{{ error() }}</div>
            }

            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Course Title</label>
                <input [(ngModel)]="form.title" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Duration</label>
                  <input [(ngModel)]="form.duration" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Category</label>
                  <input [(ngModel)]="form.category" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Mode</label>
                  <input [(ngModel)]="form.mode" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Fee</label>
                  <input [(ngModel)]="form.fee" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Description</label>
                <textarea [(ngModel)]="form.description" rows="3" class="w-full rounded-xl border border-slate-200 p-3 text-sm"></textarea>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Highlights (one per line)</label>
                <textarea [(ngModel)]="form.highlightsText" rows="3" class="w-full rounded-xl border border-slate-200 p-3 text-sm"></textarea>
              </div>
              <label class="flex items-center gap-2 text-sm text-navy-900">
                <input type="checkbox" [(ngModel)]="form.featured" />
                <span>Feature on Home Page</span>
              </label>
            </div>

            <div class="flex justify-end gap-2 pt-2">
              <button type="button" (click)="modalOpen.set(false)" class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">
                Cancel
              </button>
              <button
                type="button"
                (click)="save()"
                [disabled]="saving()"
                class="rounded-xl bg-cobalt-600 px-4 py-2 text-xs font-bold text-white hover:bg-cobalt-500 disabled:opacity-50"
              >
                {{ saving() ? 'Saving...' : editing() ? 'Update Course' : 'Create Course' }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminCoursesComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly courses = signal<Course[]>([]);
  readonly modalOpen = signal(false);
  readonly editing = signal<Course | null>(null);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  form = {
    title: '',
    description: '',
    duration: '12 Months',
    category: 'Integrated GS',
    mode: 'Offline + Live Online',
    fee: '₹1,25,000',
    highlightsText: '',
    featured: true,
  };

  ngOnInit() {
    this.api.getCourses(false).subscribe({ next: (c) => this.courses.set(c), error: () => {} });
  }

  openCreate() {
    this.editing.set(null);
    this.error.set(null);
    this.form = {
      title: '',
      description: '',
      duration: '12 Months',
      category: 'Integrated GS',
      mode: 'Offline + Live Online',
      fee: '₹1,25,000',
      highlightsText: '',
      featured: true,
    };
    this.modalOpen.set(true);
  }

  openEdit(course: Course) {
    this.editing.set(course);
    this.error.set(null);
    this.form = {
      title: course.title,
      description: course.description,
      duration: course.duration,
      category: course.category || 'Integrated GS',
      mode: course.mode || 'Offline + Live Online',
      fee: course.fee || '',
      highlightsText: (course.highlights || []).join('\n'),
      featured: Boolean(course.featured),
    };
    this.modalOpen.set(true);
  }

  save() {
    this.error.set(null);
    this.saving.set(true);
    const payload = {
      title: this.form.title,
      description: this.form.description,
      duration: this.form.duration,
      category: this.form.category,
      mode: this.form.mode,
      fee: this.form.fee,
      featured: this.form.featured,
      highlights: this.form.highlightsText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean),
    };

    const current = this.editing();
    const req$ = current
      ? this.api.updateCourse(current._id, payload)
      : this.api.createCourse(payload);

    req$.subscribe({
      next: ({ course }) => {
        if (current) {
          this.courses.update((list) => list.map((c) => (c._id === current._id ? course : c)));
        } else {
          this.courses.update((list) => [course, ...list]);
        }
        this.saving.set(false);
        this.modalOpen.set(false);
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.error?.error || 'Failed to save course.');
      },
    });
  }

  remove(id: string) {
    if (!confirm('Delete this course?')) return;
    this.api.deleteCourse(id).subscribe({
      next: () => this.courses.update((list) => list.filter((c) => c._id !== id)),
    });
  }
}
