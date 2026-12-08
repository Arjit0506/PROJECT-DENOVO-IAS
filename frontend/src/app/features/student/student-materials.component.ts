import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Course, StudyMaterial } from '../../core/models/academy.models';
import { openPdfResource } from '../../core/utils/file.utils';

@Component({
  selector: 'app-student-materials',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-extrabold text-navy-900 tracking-tight">Study Materials &amp; Compendiums</h2>
        <p class="text-sm text-slate-600 mt-1">
          Download course-specific UPSC PDFs, current affairs digests, and Ethics workbooks.
        </p>
      </div>

      <div class="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <input
          [ngModel]="search()"
          (ngModelChange)="search.set($event)"
          placeholder="Search by topic, subject, or module..."
          class="flex h-11 w-full md:max-w-md rounded-xl border border-slate-200 bg-paper-50 px-3.5 text-sm text-navy-900 focus:bg-white focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/20"
        />

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            (click)="selectedCourse.set('ALL')"
            class="rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors"
            [class]="selectedCourse() === 'ALL' ? 'bg-navy-900 text-white' : 'bg-paper-100 text-navy-900 hover:bg-cobalt-50'"
          >
            All Courses
          </button>
          @for (course of courses(); track course._id) {
            <button
              type="button"
              (click)="selectedCourse.set(course._id)"
              class="rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors"
              [class]="selectedCourse() === course._id ? 'bg-navy-900 text-white' : 'bg-paper-100 text-navy-900 hover:bg-cobalt-50'"
            >
              {{ course.title }}
            </button>
          }
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        @for (material of filtered(); track material._id) {
          <div class="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-4 hover:border-cobalt-400 transition-all shadow-sm">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700">
                  {{ material.subject || 'General Studies' }}
                </span>
                <span class="rounded-full bg-paper-100 border border-paper-300/60 px-3 py-0.5 text-xs font-semibold text-navy-800">
                  {{ material.courseTitle || 'UPSC Program' }}
                </span>
              </div>
              <h3 class="text-base font-extrabold text-navy-900">{{ material.title }}</h3>
              @if (material.description) {
                <p class="text-xs text-slate-600 leading-relaxed">{{ material.description }}</p>
              }
            </div>
            <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <span class="text-xs text-slate-400 font-medium">PDF Document</span>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="viewPdf(material)"
                  class="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-navy-900 hover:bg-paper-100 transition-colors"
                >
                  View
                </button>
                <button
                  type="button"
                  (click)="downloadPdf(material)"
                  class="rounded-xl bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-cobalt-600 transition-colors"
                >
                  Download PDF
                </button>
              </div>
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

  viewPdf(material: StudyMaterial) {
    openPdfResource(material.pdfUrl, material.title, false);
  }

  downloadPdf(material: StudyMaterial) {
    openPdfResource(material.pdfUrl, material.title, true);
  }
}
