import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { SuccessStory } from '../../core/models/academy.models';

@Component({
  selector: 'app-admin-stories',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 class="text-2xl font-extrabold text-navy-900 tracking-tight">Success Stories Management</h2>
          <p class="text-sm text-slate-600 mt-1">Publish and maintain UPSC All India Ranker profiles and achievements.</p>
        </div>
        <button
          type="button"
          (click)="openCreate()"
          class="btn-primary px-5 py-2.5"
        >
          + Add Ranker Story
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        @for (story of stories(); track story._id) {
          <div class="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700">
                  {{ story.rank }}
                </span>
                <h3 class="text-lg font-extrabold text-navy-900 mt-1.5">{{ story.studentName }}</h3>
                <p class="text-xs text-slate-500">CSE {{ story.year || '2025' }} &bull; {{ story.optionalSubject }}</p>
              </div>
              <div class="space-x-1.5">
                <button type="button" (click)="openEdit(story)" class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-paper-100">Edit</button>
                <button type="button" (click)="remove(story._id)" class="rounded-lg bg-terracotta-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-terracotta-700">Delete</button>
              </div>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">{{ story.description }}</p>
          </div>
        }
      </div>

      @if (modalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 backdrop-blur-sm p-4">
          <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-extrabold text-navy-900">{{ editing() ? 'Edit Success Story' : 'Add Ranker Story' }}</h3>
              <button type="button" (click)="modalOpen.set(false)" class="text-slate-400 hover:text-navy-900 font-bold">&#10005;</button>
            </div>
            @if (error()) {
              <div class="rounded-lg border border-terracotta-200 bg-terracotta-50 px-3 py-2 text-xs text-terracotta-800">{{ error() }}</div>
            }
            <div class="space-y-3">
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Student Name</label>
                  <input [(ngModel)]="form.studentName" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Rank</label>
                  <input [(ngModel)]="form.rank" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">CSE Year</label>
                  <input [(ngModel)]="form.year" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-navy-800 mb-1">Optional Subject</label>
                  <input [(ngModel)]="form.optionalSubject" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Photo URL (Optional)</label>
                <input [(ngModel)]="form.imageUrl" type="url" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Achievement Summary</label>
                <textarea [(ngModel)]="form.description" rows="4" class="w-full rounded-xl border border-slate-200 p-3 text-sm"></textarea>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" (click)="modalOpen.set(false)" class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="button" (click)="save()" [disabled]="saving()" class="rounded-xl bg-cobalt-600 px-4 py-2 text-xs font-bold text-white hover:bg-cobalt-500">
                {{ saving() ? 'Saving...' : editing() ? 'Update Story' : 'Publish Story' }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminStoriesComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly stories = signal<SuccessStory[]>([]);
  readonly modalOpen = signal(false);
  readonly editing = signal<SuccessStory | null>(null);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  form = {
    studentName: '',
    rank: 'AIR ',
    description: '',
    year: '2025',
    optionalSubject: 'Public Administration',
    imageUrl: '',
  };

  ngOnInit() {
    this.api.getSuccessStories(false).subscribe({ next: (s) => this.stories.set(s), error: () => {} });
  }

  openCreate() {
    this.editing.set(null);
    this.error.set(null);
    this.form = {
      studentName: '',
      rank: 'AIR ',
      description: '',
      year: '2025',
      optionalSubject: 'Public Administration',
      imageUrl: '',
    };
    this.modalOpen.set(true);
  }

  openEdit(story: SuccessStory) {
    this.editing.set(story);
    this.error.set(null);
    this.form = {
      studentName: story.studentName,
      rank: story.rank,
      description: story.description,
      year: story.year || '2025',
      optionalSubject: story.optionalSubject || '',
      imageUrl: story.imageUrl || '',
    };
    this.modalOpen.set(true);
  }

  save() {
    this.error.set(null);
    this.saving.set(true);
    const current = this.editing();
    const req$ = current
      ? this.api.updateSuccessStory(current._id, this.form)
      : this.api.createSuccessStory(this.form);

    req$.subscribe({
      next: ({ story }) => {
        if (current) {
          this.stories.update((list) => list.map((s) => (s._id === current._id ? story : s)));
        } else {
          this.stories.update((list) => [story, ...list]);
        }
        this.saving.set(false);
        this.modalOpen.set(false);
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.error?.error || 'Failed to save story.');
      },
    });
  }

  remove(id: string) {
    if (!confirm('Delete this success story?')) return;
    this.api.deleteSuccessStory(id).subscribe({
      next: () => this.stories.update((list) => list.filter((s) => s._id !== id)),
    });
  }
}
