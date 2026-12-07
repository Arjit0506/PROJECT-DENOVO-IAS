import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Course, StudyMaterial } from '../../core/models/academy.models';

@Component({
  selector: 'app-student-materials',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-extrabold text-navy-900">Study Materials &amp; Compendiums</h2>
        <p class="text-sm text-slate-600 mt-1">
          Download course-specific UPSC PDFs, current affairs digests, and Ethics workbooks.
        </p>
      </div>

      <div class="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <input
          [ngModel]="search()"
          (ngModelChange)="search.set($event)"
          placeholder="Search by topic, subject, or module..."
          class="flex h-11 w-full md:max-w-md rounded-lg border border-slate-200 px-3.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
        />

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            (click)="selectedCourse.set('ALL')"
            class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
            [class]="selectedCourse() === 'ALL' ? 'bg-navy-800 text-white' : 'bg-slate-100 text-navy-800'"
          >
            All Courses
          </button>
          @for (course of courses(); track course._id) {
            <button
              type="button"
              (click)="selectedCourse.set(course._id)"
              class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
              [class]="selectedCourse() === course._id ? 'bg-navy-800 text-white' : 'bg-slate-100 text-navy-800'"
            >
              {{ course.title }}
            </button>
          }
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        @for (material of filtered(); track material._id) {
          <div class="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-4 hover:border-gold-400 transition-all">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-full bg-gold-50 border border-gold-300 px-3 py-0.5 text-xs font-semibold text-gold-800">
                  {{ material.subject || 'General Studies' }}
                </span>
                <span class="rounded-full bg-navy-50 px-3 py-0.5 text-xs font-semibold text-navy-700">
                  {{ material.courseTitle || 'UPSC Program' }}
                </span>
              </div>
              <h3 class="text-base font-bold text-navy-900">{{ material.title }}</h3>
              @if (material.description) {
                <p class="text-xs text-slate-600 leading-relaxed">{{ material.description }}</p>
              }
            </div>
            <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span class="text-xs text-slate-400">PDF Document</span>
              <a
                [href]="material.pdfUrl"
                target="_blank"
                rel="noopener noreferrer"
                download
                class="rounded-lg bg-navy-800 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-700"
              >
                Download PDF
              </a>
            </div>
          </div>
        } @empty {
          <div class="md:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
            No study materials matched your filter.
          </div>
        }
      </div>
    </div>
  `,
})
export class StudentMaterialsComponent implements OnInit {
  private readonly api = inject(ApiService);

  readonly materials = signal<StudyMaterial[]>([]);
  readonly courses = signal<Course[]>([]);
  readonly search = signal('');
  readonly selectedCourse = signal('ALL');

  readonly filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    const cid = this.selectedCourse();
    return this.materials().filter((m) => {
      const matchesCourse = cid === 'ALL' || m.courseId === cid;
      const matchesSearch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        (m.subject || '').toLowerCase().includes(q) ||
        (m.courseTitle || '').toLowerCase().includes(q);
      return matchesCourse && matchesSearch;
    });
  });

  ngOnInit() {
    this.api.getMaterials().subscribe({ next: (m) => this.materials.set(m), error: () => {} });
    this.api.getCourses(false).subscribe({ next: (c) => this.courses.set(c), error: () => {} });
  }
}
