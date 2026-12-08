import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { AdminOverview, ContactQuery, QueryStatus } from '../../core/models/academy.models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div class="space-y-8">
      <div>
        <h2 class="text-2xl font-extrabold text-navy-900 tracking-tight">Institute Overview &amp; Analytics</h2>
        <p class="text-sm text-slate-600 mt-1">
          Centralized command console for managing students, courses, study PDFs, website content, and admissions enquiries.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <a routerLink="/admin/students" class="rounded-2xl border border-slate-200 bg-white p-6 hover:border-cobalt-400 hover:shadow-md transition-all shadow-card">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500">Total Students</p>
          <p class="text-3xl font-extrabold text-navy-900 mt-1 tabular-nums">{{ overview()?.totalStudents ?? 0 }}</p>
        </a>
        <a routerLink="/admin/courses" class="rounded-2xl border border-slate-200 bg-white p-6 hover:border-cobalt-400 hover:shadow-md transition-all shadow-card">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500">Total Courses</p>
          <p class="text-3xl font-extrabold text-cobalt-600 mt-1 tabular-nums">{{ overview()?.totalCourses ?? 0 }}</p>
        </a>
        <a routerLink="/admin/materials" class="rounded-2xl border border-slate-200 bg-white p-6 hover:border-cobalt-400 hover:shadow-md transition-all shadow-card">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500">Study Materials</p>
          <p class="text-3xl font-extrabold text-teal-600 mt-1 tabular-nums">{{ overview()?.totalMaterials ?? 0 }}</p>
        </a>
        <a routerLink="/admin/queries" class="rounded-2xl border border-slate-200 bg-white p-6 hover:border-cobalt-400 hover:shadow-md transition-all shadow-card">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500">Contact Queries</p>
          <p class="text-3xl font-extrabold text-navy-900 mt-1 tabular-nums">{{ overview()?.totalQueries ?? 0 }}</p>
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div class="rounded-2xl border border-slate-200 bg-white p-6 flex items-end justify-between shadow-sm">
          <div>
            <p class="text-sm font-bold text-navy-900">Gallery Showcase</p>
            <p class="text-2xl font-extrabold text-navy-900 mt-1 tabular-nums">{{ overview()?.totalGallery ?? 0 }}</p>
            <p class="text-xs text-slate-500">Published photos</p>
          </div>
          <a routerLink="/admin/gallery" class="text-xs font-bold text-cobalt-600 hover:text-cobalt-700">Manage &rarr;</a>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-6 flex items-end justify-between shadow-sm">
          <div>
            <p class="text-sm font-bold text-navy-900">Testimonials</p>
            <p class="text-2xl font-extrabold text-navy-900 mt-1 tabular-nums">{{ overview()?.totalTestimonials ?? 0 }}</p>
            <p class="text-xs text-slate-500">Student reviews</p>
          </div>
          <a routerLink="/admin/testimonials" class="text-xs font-bold text-cobalt-600 hover:text-cobalt-700">Manage &rarr;</a>
        </div>
      </div>

      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-extrabold text-navy-900">Recent Admissions &amp; Contact Queries</h3>
          <a routerLink="/admin/queries" class="text-xs font-bold text-cobalt-600 hover:text-cobalt-700">View All &rarr;</a>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white overflow-x-auto shadow-sm">
          <table class="w-full text-sm text-left">
            <thead class="bg-paper-100 text-navy-900 border-b border-slate-200 text-xs uppercase tracking-wider">
              <tr>
                <th class="px-5 py-3.5">Aspirant</th>
                <th class="px-5 py-3.5">Message</th>
                <th class="px-5 py-3.5">Status</th>
                <th class="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              @for (q of recentQueries(); track q._id) {
                <tr class="hover:bg-paper-50 align-top">
                  <td class="px-5 py-4">
                    <p class="font-bold text-navy-900">{{ q.name }}</p>
                    <p class="text-xs text-slate-500">{{ q.email }}</p>
                    <p class="text-xs text-slate-500 tabular-nums">{{ q.phone }}</p>
                  </td>
                  <td class="px-5 py-4 text-slate-700 max-w-md">{{ q.message }}</td>
                  <td class="px-5 py-4">
                    <select
                      [ngModel]="q.status || 'NEW'"
                      (ngModelChange)="updateStatus(q._id, $event)"
                      class="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-navy-900"
                    >
                      <option value="NEW">NEW</option>
                      <option value="REVIEWED">REVIEWED</option>
                      <option value="RESOLVED">RESOLVED</option>
                    </select>
                  </td>
                  <td class="px-5 py-4 text-right">
                    <button
                      type="button"
                      (click)="deleteQuery(q._id)"
                      class="rounded-lg bg-terracotta-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-terracotta-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="4" class="px-5 py-10 text-center text-slate-500">No contact queries yet.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
})
export class AdminDashboardComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly overview = signal<AdminOverview | null>(null);
  readonly recentQueries = signal<ContactQuery[]>([]);

  ngOnInit() {
    this.api.getAdminOverview().subscribe({
      next: (data) => {
        this.overview.set(data);
        this.recentQueries.set(data.recentQueries || []);
      },
      error: () => {},
    });
  }

  updateStatus(id: string, status: QueryStatus) {
    this.api.updateContactStatus(id, status).subscribe({
      next: () => {
        this.recentQueries.update((list) =>
          list.map((q) => (q._id === id ? { ...q, status } : q))
        );
      },
    });
  }

  deleteQuery(id: string) {
    if (!confirm('Delete this contact query?')) return;
    this.api.deleteContactQuery(id).subscribe({
      next: () => {
        this.recentQueries.update((list) => list.filter((q) => q._id !== id));
      },
    });
  }
}
