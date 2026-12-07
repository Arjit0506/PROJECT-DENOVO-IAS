import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Course, User, UserRole } from '../../core/models/academy.models';

@Component({
  selector: 'app-admin-students',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-extrabold text-navy-900">Student Management</h2>
        <p class="text-sm text-slate-600 mt-1">Create, edit, enroll, or remove student and administrator accounts.</p>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <input
          [ngModel]="search()"
          (ngModelChange)="search.set($event)"
          placeholder="Search students by name or email..."
          class="flex h-11 w-full sm:max-w-sm rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy-900"
        />
        <button
          type="button"
          (click)="openCreate()"
          class="rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-gold"
        >
          + Add Student / User
        </button>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-navy-50/70 text-navy-900 border-b border-slate-200 text-xs uppercase tracking-wider">
            <tr>
              <th class="px-5 py-3.5">Name</th>
              <th class="px-5 py-3.5">Email</th>
              <th class="px-5 py-3.5">Role</th>
              <th class="px-5 py-3.5">Target Year</th>
              <th class="px-5 py-3.5">Courses</th>
              <th class="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            @for (s of filtered(); track s._id) {
              <tr class="hover:bg-slate-50/70">
                <td class="px-5 py-4 font-semibold text-navy-900">
                  {{ s.name }}
                  @if (s.phone) {
                    <span class="block text-xs font-normal text-slate-500">{{ s.phone }}</span>
                  }
                </td>
                <td class="px-5 py-4 text-slate-600">{{ s.email }}</td>
                <td class="px-5 py-4">
                  <span
                    class="rounded-full px-3 py-0.5 text-xs font-bold"
                    [class]="s.role === 'ADMIN' ? 'bg-gold-50 text-gold-800 border border-gold-300' : 'bg-navy-50 text-navy-700'"
                  >
                    {{ s.role }}
                  </span>
                </td>
                <td class="px-5 py-4 text-slate-600">{{ s.targetYear || '—' }}</td>
                <td class="px-5 py-4 text-slate-600">{{ s.enrolledCourses?.length || 0 }} enrolled</td>
                <td class="px-5 py-4 text-right space-x-2">
                  <button
                    type="button"
                    (click)="openEdit(s)"
                    class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-800 hover:bg-slate-50"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    (click)="remove(s._id)"
                    class="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="6" class="px-5 py-10 text-center text-slate-500">No student records matched.</td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (modalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 backdrop-blur-sm p-4">
          <div class="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-bold text-navy-900">
                {{ editing() ? 'Edit User Account' : 'Create New Student / User' }}
              </h3>
              <button type="button" (click)="modalOpen.set(false)" class="text-slate-400 font-bold">&#10005;</button>
            </div>

            @if (error()) {
              <div class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {{ error() }}
              </div>
            }

            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Full Name</label>
                <input [(ngModel)]="form.name" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Email</label>
                <input [(ngModel)]="form.email" type="email" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Role</label>
                  <select [(ngModel)]="form.role" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm">
                    <option value="STUDENT">STUDENT</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Target Year</label>
                  <input [(ngModel)]="form.targetYear" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Phone</label>
                <input [(ngModel)]="form.phone" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">
                  {{ editing() ? 'New Password (optional)' : 'Password (min 8 chars)' }}
                </label>
                <input [(ngModel)]="form.password" type="password" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
              @if (courses().length) {
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Enrolled Courses</label>
                  <div class="max-h-32 overflow-y-auto rounded-lg border border-slate-200 p-2.5 space-y-1">
                    @for (c of courses(); track c._id) {
                      <label class="flex items-center gap-2 text-xs text-navy-900 cursor-pointer">
                        <input
                          type="checkbox"
                          [checked]="form.enrolledCourses.includes(c._id)"
                          (change)="toggleCourse(c._id)"
                        />
                        <span>{{ c.title }}</span>
                      </label>
                    }
                  </div>
                </div>
              }
            </div>

            <div class="flex justify-end gap-2 pt-2">
              <button type="button" (click)="modalOpen.set(false)" class="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold">
                Cancel
              </button>
              <button
                type="button"
                (click)="save()"
                [disabled]="saving()"
                class="rounded-lg bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2 text-xs font-semibold text-navy-900"
              >
                {{ saving() ? 'Saving...' : editing() ? 'Update User' : 'Create User' }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminStudentsComponent implements OnInit {
  private readonly api = inject(ApiService);

  readonly students = signal<User[]>([]);
  readonly courses = signal<Course[]>([]);
  readonly search = signal('');
  readonly modalOpen = signal(false);
  readonly editing = signal<User | null>(null);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  form = {
    name: '',
    email: '',
    password: '',
    role: 'STUDENT' as UserRole,
    phone: '',
    targetYear: '2027',
    enrolledCourses: [] as string[],
  };

  readonly filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    return this.students().filter(
      (s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
    );
  });

  ngOnInit() {
    this.api.getStudents().subscribe({ next: (s) => this.students.set(s), error: () => {} });
    this.api.getCourses(false).subscribe({ next: (c) => this.courses.set(c), error: () => {} });
  }

  openCreate() {
    this.editing.set(null);
    this.error.set(null);
    this.form = {
      name: '',
      email: '',
      password: '',
      role: 'STUDENT',
      phone: '',
      targetYear: '2027',
      enrolledCourses: [],
    };
    this.modalOpen.set(true);
  }

  openEdit(user: User) {
    this.editing.set(user);
    this.error.set(null);
    this.form = {
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      phone: user.phone || '',
      targetYear: user.targetYear || '2027',
      enrolledCourses: [...(user.enrolledCourses || [])],
    };
    this.modalOpen.set(true);
  }

  toggleCourse(courseId: string) {
    if (this.form.enrolledCourses.includes(courseId)) {
      this.form.enrolledCourses = this.form.enrolledCourses.filter((id) => id !== courseId);
    } else {
      this.form.enrolledCourses = [...this.form.enrolledCourses, courseId];
    }
  }

  save() {
    this.error.set(null);
    this.saving.set(true);
    const current = this.editing();
    const req$ = current
      ? this.api.updateStudent(current._id, this.form)
      : this.api.createStudent(this.form);

    req$.subscribe({
      next: ({ student }) => {
        if (current) {
          this.students.update((list) => list.map((s) => (s._id === current._id ? student : s)));
        } else {
          this.students.update((list) => [student, ...list]);
        }
        this.saving.set(false);
        this.modalOpen.set(false);
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.error?.error || 'Failed to save user.');
      },
    });
  }

  remove(id: string) {
    if (!confirm('Are you sure you want to remove this user?')) return;
    this.api.deleteStudent(id).subscribe({
      next: () => this.students.update((list) => list.filter((s) => s._id !== id)),
      error: (err) => alert(err?.error?.error || 'Unable to delete user.'),
    });
  }
}
