import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Course, StudyMaterial } from '../../core/models/academy.models';

@Component({
  selector: 'app-admin-materials',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-extrabold text-navy-900">Study Materials Management</h2>
          <p class="text-sm text-slate-600 mt-1">Upload and organize PDF notes and workbooks linked to courses.</p>
        </div>
        <button
          type="button"
          (click)="openCreate()"
          class="rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-gold"
        >
          + Upload Study Material
        </button>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-navy-50/70 text-navy-900 border-b border-slate-200 text-xs uppercase tracking-wider">
            <tr>
              <th class="px-5 py-3.5">Title</th>
              <th class="px-5 py-3.5">Subject</th>
              <th class="px-5 py-3.5">Course</th>
              <th class="px-5 py-3.5">PDF Link</th>
              <th class="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            @for (item of materials(); track item._id) {
              <tr class="hover:bg-slate-50/70">
                <td class="px-5 py-4 font-semibold text-navy-900">{{ item.title }}</td>
                <td class="px-5 py-4">
                  <span class="rounded-full bg-gold-50 border border-gold-300 px-3 py-0.5 text-xs font-semibold text-gold-800">
                    {{ item.subject || 'General Studies' }}
                  </span>
                </td>
                <td class="px-5 py-4 text-slate-600">{{ item.courseTitle || 'UPSC Program' }}</td>
                <td class="px-5 py-4">
                  <a [href]="item.pdfUrl" target="_blank" rel="noreferrer" class="text-xs font-semibold text-navy-700 hover:text-gold-600">
                    Open PDF &rarr;
                  </a>
                </td>
                <td class="px-5 py-4 text-right space-x-2">
                  <button type="button" (click)="openEdit(item)" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-800">Edit</button>
                  <button type="button" (click)="remove(item._id)" class="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white">Delete</button>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="5" class="px-5 py-10 text-center text-slate-500">No study materials published yet.</td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (modalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 backdrop-blur-sm p-4">
          <div class="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-bold text-navy-900">{{ editing() ? 'Edit Study Material' : 'Add Study Material' }}</h3>
              <button type="button" (click)="modalOpen.set(false)" class="text-slate-400 font-bold">&#10005;</button>
            </div>

            @if (error()) {
              <div class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{{ error() }}</div>
            }

            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Material Title</label>
                <input [(ngModel)]="form.title" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">PDF URL</label>
                <input [(ngModel)]="form.pdfUrl" type="url" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Course</label>
                  <select [(ngModel)]="form.courseId" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm">
                    @for (c of courses(); track c._id) {
                      <option [value]="c._id">{{ c.title }}</option>
                    }
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Subject</label>
                  <input [(ngModel)]="form.subject" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Description</label>
                <textarea [(ngModel)]="form.description" rows="3" class="w-full rounded-lg border border-slate-200 p-3 text-sm"></textarea>
              </div>
            </div>

            <div class="flex justify-end gap-2 pt-2">
              <button type="button" (click)="modalOpen.set(false)" class="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="button" (click)="save()" [disabled]="saving()" class="rounded-lg bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2 text-xs font-semibold text-navy-900">
                {{ saving() ? 'Saving...' : editing() ? 'Update Material' : 'Publish Material' }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminMaterialsComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly materials = signal<StudyMaterial[]>([]);
  readonly courses = signal<Course[]>([]);
  readonly modalOpen = signal(false);
  readonly editing = signal<StudyMaterial | null>(null);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  form = {
    title: '',
    pdfUrl: '',
    courseId: '',
    subject: 'General Studies',
    description: '',
  };

  ngOnInit() {
    this.api.getMaterials().subscribe({ next: (m) => this.materials.set(m), error: () => {} });
    this.api.getCourses(false).subscribe({
      next: (c) => {
        this.courses.set(c);
        if (!this.form.courseId && c.length) this.form.courseId = c[0]._id;
      },
      error: () => {},
    });
  }

  openCreate() {
    this.editing.set(null);
    this.error.set(null);
    this.form = {
      title: '',
      pdfUrl: '',
      courseId: this.courses()[0]?._id || '',
      subject: 'General Studies',
      description: '',
    };
    this.modalOpen.set(true);
  }

  openEdit(item: StudyMaterial) {
    this.editing.set(item);
    this.error.set(null);
    this.form = {
      title: item.title,
      pdfUrl: item.pdfUrl,
      courseId: item.courseId,
      subject: item.subject || 'General Studies',
      description: item.description || '',
    };
    this.modalOpen.set(true);
  }

  save() {
    this.error.set(null);
    this.saving.set(true);
    const current = this.editing();
    const req$ = current
      ? this.api.updateMaterial(current._id, this.form)
      : this.api.createMaterial(this.form);

    req$.subscribe({
      next: ({ material }) => {
        if (current) {
          this.materials.update((list) => list.map((m) => (m._id === current._id ? material : m)));
        } else {
          this.materials.update((list) => [material, ...list]);
        }
        this.saving.set(false);
        this.modalOpen.set(false);
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.error?.error || 'Failed to save material.');
      },
    });
  }

  remove(id: string) {
    if (!confirm('Delete this study material?')) return;
    this.api.deleteMaterial(id).subscribe({
      next: () => this.materials.update((list) => list.filter((m) => m._id !== id)),
    });
  }
}
