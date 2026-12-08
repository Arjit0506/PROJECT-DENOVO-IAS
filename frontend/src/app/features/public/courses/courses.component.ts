import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { SeoService } from '../../../core/services/seo.service';
import { INSTITUTE_INFO } from '../../../core/data/seed-data';
import { Course } from '../../../core/models/academy.models';
import { CourseCardComponent } from '../../../shared/components/course-card.component';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [RouterLink, CourseCardComponent],
  template: `
    <div class="pb-20">
      <section class="navy-hero-gradient text-white py-20 relative overflow-hidden">
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-60"></div>
        <div class="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span class="pill-dark">
            Fee Structure 2026–2028
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight">UPSC Programmes &amp; Batches</h1>
          <p class="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg">
            Mains-cum-Prelims Integrated batches, GS Mains Answer Writing, History Optional, and Flexible Weekend 1-to-1 Mentorship.
          </p>
        </div>
      </section>

      <section class="py-16 bg-paper-100">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <!-- Course Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            @for (course of courses(); track course._id) {
              <app-course-card [course]="course" />
            }
          </div>

          <!-- Official 2026-2028 Fee Structure Table -->
          <div class="rounded-3xl border border-slate-200 bg-white shadow-card overflow-hidden">
            <div class="bg-navy-950 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
              <div>
                <p class="text-xs font-bold uppercase tracking-widest text-cobalt-300">De Novo IAS &bull; Official Schedule</p>
                <h2 class="text-xl sm:text-2xl font-extrabold mt-0.5">Fee Structure 2026–2028 Summary</h2>
              </div>
              <button
                type="button"
                (click)="showBrochure.set(true)"
                class="rounded-xl bg-cobalt-600 px-4 py-2 text-xs font-bold text-white hover:bg-cobalt-500 transition-colors shadow-cobalt"
              >
                View Official Fee Chart Image
              </button>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-sm text-left">
                <thead class="bg-paper-100 text-navy-900 border-b border-slate-200 text-xs uppercase tracking-wider">
                  <tr>
                    <th class="px-6 py-4">Programme</th>
                    <th class="px-6 py-4">Duration</th>
                    <th class="px-6 py-4">Key Highlights</th>
                    <th class="px-6 py-4 text-right">Fee</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  @for (c of courses(); track c._id) {
                    <tr class="hover:bg-paper-50 align-top transition-colors">
                      <td class="px-6 py-4 font-extrabold text-navy-900">{{ c.title }}</td>
                      <td class="px-6 py-4 text-slate-600 font-medium">{{ c.duration }}</td>
                      <td class="px-6 py-4 text-xs text-slate-600">
                        {{ c.highlights?.slice(0, 3)?.join(' • ') || c.description }}
                      </td>
                      <td class="px-6 py-4 text-right font-extrabold text-cobalt-700 whitespace-nowrap tabular-nums">
                        {{ c.fee }}
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>

          <!-- Counseling Callout -->
          <div class="rounded-3xl border border-cobalt-200 bg-white p-8 sm:p-10 shadow-card flex flex-col lg:flex-row items-center justify-between gap-6">
            <div class="space-y-2 max-w-2xl">
              <p class="text-xs font-bold uppercase tracking-wider text-cobalt-600">{{ info.slogan }}</p>
              <h2 class="text-2xl font-extrabold text-navy-900">Visit Old Rajender Nagar or Book Counseling</h2>
              <p class="text-sm text-slate-600">
                Call <strong class="tabular-nums text-navy-900">{{ info.phoneDisplay }}</strong> or visit <strong class="text-navy-900">{{ info.address }}</strong> for a free 1-on-1 assessment before selecting your batch.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 shrink-0">
              <a routerLink="/contact" class="btn-primary">
                Book Free Counseling
              </a>
              <a routerLink="/register" class="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-navy-900 hover:bg-paper-100 transition-colors">
                Student Registration
              </a>
            </div>
          </div>
        </div>
      </section>

      @if (showBrochure()) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 backdrop-blur-sm p-4"
          (click)="showBrochure.set(false)"
        >
          <div
            class="max-w-3xl w-full rounded-2xl bg-white p-4 sm:p-6 shadow-2xl space-y-3 max-h-[92vh] overflow-y-auto"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-bold text-navy-900">De Novo IAS — Official Fee Structure 2026–2028</h3>
              <button type="button" (click)="showBrochure.set(false)" class="rounded-lg px-2.5 py-1 font-bold text-slate-500 hover:bg-slate-100">
                &#10005;
              </button>
            </div>
            <img src="/images/fee-structure.jpg" alt="De Novo IAS Official Fee Structure 2026-2028" class="w-full rounded-xl border border-slate-200" />
          </div>
        </div>
      }
    </div>
  `,
})
export class CoursesComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly seo = inject(SeoService);
  readonly info = INSTITUTE_INFO;
  readonly courses = signal<Course[]>([]);
  readonly showBrochure = signal(false);

  ngOnInit() {
    this.seo.update(
      'UPSC Programmes & Fee Structure 2026–2028',
      'Explore Target 2028 (GS + Essay, GS + Essay + History Optional), GS Mains 2027, History Optional 2027, and Weekend 1-to-1 Mentorship at De Novo IAS.'
    );
    this.api.getCourses().subscribe((data) => this.courses.set(data));
  }
}
