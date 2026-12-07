import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { GalleryCategory, GalleryItem } from '../../core/models/academy.models';

@Component({
  selector: 'app-admin-gallery',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-extrabold text-navy-900">Gallery Management</h2>
          <p class="text-sm text-slate-600 mt-1">Curate photos across Events, Seminars, Workshops, and Institute Photos.</p>
        </div>
        <button
          type="button"
          (click)="openCreate()"
          class="rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-gold"
        >
          + Add Gallery Photo
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        @for (item of items(); track item._id) {
          <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <img [src]="item.imageUrl" [alt]="item.title || item.category" class="h-48 w-full object-cover" />
            <div class="p-4 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="rounded-full bg-gold-50 border border-gold-300 px-3 py-0.5 text-xs font-semibold text-gold-800">
                  {{ item.category }}
                </span>
                <div class="space-x-1.5">
                  <button type="button" (click)="openEdit(item)" class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold">Edit</button>
                  <button type="button" (click)="remove(item._id)" class="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white">Delete</button>
                </div>
              </div>
              <h3 class="font-bold text-navy-900 text-sm">{{ item.title || 'De Nova Campus Moment' }}</h3>
              @if (item.caption) {
                <p class="text-xs text-slate-600 line-clamp-2">{{ item.caption }}</p>
              }
            </div>
          </div>
        }
      </div>

      @if (modalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 backdrop-blur-sm p-4">
          <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-bold text-navy-900">{{ editing() ? 'Edit Gallery Photo' : 'Add Gallery Photo' }}</h3>
              <button type="button" (click)="modalOpen.set(false)" class="text-slate-400 font-bold">&#10005;</button>
            </div>
            @if (error()) {
              <div class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{{ error() }}</div>
            }
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Image URL</label>
                <input [(ngModel)]="form.imageUrl" type="url" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Category</label>
                <select [(ngModel)]="form.category" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm">
                  @for (cat of categories; track cat) {
                    <option [value]="cat">{{ cat }}</option>
                  }
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Title</label>
                <input [(ngModel)]="form.title" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Caption</label>
                <input [(ngModel)]="form.caption" class="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm" />
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" (click)="modalOpen.set(false)" class="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="button" (click)="save()" [disabled]="saving()" class="rounded-lg bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2 text-xs font-semibold text-navy-900">
                {{ saving() ? 'Saving...' : editing() ? 'Update Photo' : 'Add Photo' }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminGalleryComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly categories: GalleryCategory[] = ['Events', 'Seminars', 'Workshops', 'Institute Photos'];
  readonly items = signal<GalleryItem[]>([]);
  readonly modalOpen = signal(false);
  readonly editing = signal<GalleryItem | null>(null);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  form = {
    imageUrl: '',
    category: 'Events' as GalleryCategory,
    title: '',
    caption: '',
  };

  ngOnInit() {
    this.api.getGallery(false).subscribe({ next: (items) => this.items.set(items), error: () => {} });
  }

  openCreate() {
    this.editing.set(null);
    this.error.set(null);
    this.form = { imageUrl: '', category: 'Events', title: '', caption: '' };
    this.modalOpen.set(true);
  }

  openEdit(item: GalleryItem) {
    this.editing.set(item);
    this.error.set(null);
    this.form = {
      imageUrl: item.imageUrl,
      category: item.category,
      title: item.title || '',
      caption: item.caption || '',
    };
    this.modalOpen.set(true);
  }

  save() {
    this.error.set(null);
    this.saving.set(true);
    const current = this.editing();
    const req$ = current
      ? this.api.updateGalleryItem(current._id, this.form)
      : this.api.createGalleryItem(this.form);

    req$.subscribe({
      next: ({ item }) => {
        if (current) {
          this.items.update((list) => list.map((i) => (i._id === current._id ? item : i)));
        } else {
          this.items.update((list) => [item, ...list]);
        }
        this.saving.set(false);
        this.modalOpen.set(false);
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.error?.error || 'Failed to save gallery item.');
      },
    });
  }

  remove(id: string) {
    if (!confirm('Remove this gallery photo?')) return;
    this.api.deleteGalleryItem(id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i._id !== id)),
    });
  }
}
