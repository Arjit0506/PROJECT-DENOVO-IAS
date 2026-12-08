import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
import { STUDENT_NOTICES } from '../../core/data/seed-data';
import { Course, User } from '../../core/models/academy.models';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="space-y-8">
      <div class="rounded-3xl navy-hero-gradient text-white p-7 sm:p-9 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-50"></div>
        <div class="relative space-y-2.5">
          <span class="pill-dark">
            Target CSE {{ student()?.targetYear || '2027' }}
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {{ student()?.name || auth.currentUser()?.name }}
          </h2>
          <p class="text-sm text-slate-300 max-w-xl">
            Stay consistent with your daily UPSC syllabus targets, download curated PDF notes, and review upcoming mock test schedules.
          </p>
        </div>
        <a
          routerLink="/student/materials"
          class="relative shrink-0 btn-primary"
        >
          Browse Study Materials &rarr;
        </a>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500">My Enrolled Courses</p>
          <p class="text-3xl font-extrabold text-navy-900 mt-1 tabular-nums">{{ courses().length }}</p>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500">Available PDF Notes</p>
          <p class="text-3xl font-extrabold text-cobalt-600 mt-1 tabular-nums">{{ materialsCount() }}</p>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500">Active Notices</p>
          <p class="text-3xl font-extrabold text-teal-600 mt-1 tabular-nums">{{ notices.length }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-7">
        <div class="lg:col-span-7 space-y-4">
          <h3 class="text-xl font-extrabold text-navy-900">My Courses</h3>
          <div class="space-y-4">
            @for (course of courses(); track course._id) {
              <div class="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 hover:border-cobalt-400 transition-colors shadow-sm">
                <div class="flex items-center justify-between gap-2">
                  <span class="rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700">
                    {{ course.category || 'UPSC Program' }}
                  </span>
                  <span class="text-xs font-bold text-teal-700">&#10003; Active Access</span>
                </div>
                <h4 class="text-lg font-extrabold text-navy-900">{{ course.title }}</h4>
                <p class="text-sm text-slate-600">{{ course.description }}</p>
                <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Duration: {{ course.duration }}</span>
                  <a routerLink="/student/materials" class="font-bold text-cobalt-600 hover:text-cobalt-700">
                    Open Materials &rarr;
                  </a>
                </div>
              </div>
            }
          </div>
        </div>

        <div class="lg:col-span-5 space-y-4">
          <h3 class="text-xl font-extrabold text-navy-900">Important Notices</h3>
          <div class="rounded-2xl border border-slate-200 bg-white p-5 divide-y divide-slate-100 shadow-sm">
            @for (notice of notices; track notice.id) {
              <div class="py-4 first:pt-1 last:pb-1 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="rounded-full bg-cobalt-50 border border-cobalt-100 px-2.5 py-0.5 text-xs font-bold text-cobalt-700">
                    {{ notice.category }}
                  </span>
                  <span class="text-xs text-slate-400 tabular-nums">{{ notice.date }}</span>
                </div>
                <h4 class="text-sm font-bold text-navy-900">{{ notice.title }}</h4>
                <p class="text-xs text-slate-600 leading-relaxed">{{ notice.summary }}</p>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class StudentDashboardComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly api = inject(ApiService);

  readonly student = signal<User | null>(null);
  readonly courses = signal<Course[]>([]);
  readonly materialsCount = signal(0);
  readonly notices = STUDENT_NOTICES;

  ngOnInit() {
    this.api.getStudentDashboard().subscribe({
      next: (res) => {
        this.student.set(res.user);
        this.courses.set(res.courses || []);
        this.materialsCount.set(res.materialsCount || 0);
      },
      error: () => {},
    });
  }
}
