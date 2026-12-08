import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { ContactQuery, QueryStatus } from '../../core/models/academy.models';

@Component({
  selector: 'app-admin-queries',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-extrabold text-navy-900 tracking-tight">Contact Query Management</h2>
        <p class="text-sm text-slate-600 mt-1">Track, review, and resolve admissions inquiries submitted on the public Contact page.</p>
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
            @for (q of queries(); track q._id) {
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
                    (click)="remove(q._id)"
                    class="rounded-lg bg-terracotta-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-terracotta-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="4" class="px-5 py-10 text-center text-slate-500">No contact queries submitted yet.</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AdminQueriesComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly queries = signal<ContactQuery[]>([]);

  ngOnInit() {
    this.api.getContactQueries().subscribe({ next: (q) => this.queries.set(q), error: () => {} });
  }

  updateStatus(id: string, status: QueryStatus) {
    this.api.updateContactStatus(id, status).subscribe({
      next: () => {
        this.queries.update((list) => list.map((q) => (q._id === id ? { ...q, status } : q)));
      },
    });
  }

  remove(id: string) {
    if (!confirm('Delete this contact query?')) return;
    this.api.deleteContactQuery(id).subscribe({
      next: () => this.queries.update((list) => list.filter((q) => q._id !== id)),
    });
  }
}
