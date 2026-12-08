import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { GalleryCategory, GalleryItem } from '../../core/models/academy.models';
import { formatFileSize, isVideoMediaUrl, readFileAsDataUrl } from '../../core/utils/file.utils';

@Component({
  selector: 'app-admin-gallery',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 class="text-2xl font-extrabold text-navy-900 tracking-tight">Gallery Management</h2>
          <p class="text-sm text-slate-600 mt-1">Upload and curate campus photos &amp; videos across Events, Seminars, Workshops, and Institute Photos.</p>
        </div>
        <button
          type="button"
          (click)="openCreate()"
          class="btn-primary px-5 py-2.5"
        >
          + Upload Photo / Video
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        @for (item of items(); track item._id) {
          <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div class="relative h-48 w-full bg-navy-950">
              @if (isVideo(item.imageUrl)) {
                <video
                  [src]="item.imageUrl"
                  controls
                  playsinline
                  preload="metadata"
                  class="h-full w-full object-cover"
                ></video>
                <span class="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-navy-950/80 border border-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Video
                </span>
              } @else {
                <img [src]="item.imageUrl" [alt]="item.title || item.category" class="h-full w-full object-cover" />
              }
            </div>
            <div class="p-4 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700">
                  {{ item.category }}
                </span>
                <div class="space-x-1.5">
                  <button type="button" (click)="openEdit(item)" class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-paper-100">Edit</button>
                  <button type="button" (click)="remove(item._id)" class="rounded-lg bg-terracotta-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-terracotta-700">Delete</button>
                </div>
              </div>
              <h3 class="font-bold text-navy-900 text-sm">{{ item.title || 'De Novo Campus Moment' }}</h3>
              @if (item.caption) {
                <p class="text-xs text-slate-600 line-clamp-2">{{ item.caption }}</p>
              }
            </div>
          </div>
        }
      </div>

      @if (modalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 backdrop-blur-sm p-4">
          <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-extrabold text-navy-900">{{ editing() ? 'Edit Gallery Media' : 'Upload Photo or Video' }}</h3>
              <button type="button" (click)="modalOpen.set(false)" class="text-slate-400 hover:text-navy-900 font-bold">&#10005;</button>
            </div>
            @if (error()) {
              <div class="rounded-lg border border-terracotta-200 bg-terracotta-50 px-3 py-2 text-xs text-terracotta-800">{{ error() }}</div>
            }
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1.5">Upload Image or Video</label>
                <label class="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-paper-50 p-4 text-center cursor-pointer hover:border-cobalt-400 hover:bg-cobalt-50/30 transition-colors">
                  <input
                    type="file"
                    accept="image/*,video/*,.jpg,.jpeg,.png,.webp,.gif,.mp4,.webm,.mov,.ogg,.m4v"
                    (change)="onMediaSelected($event)"
                    class="hidden"
                  />
                  @if (form.imageUrl) {
                    @if (isVideo(form.imageUrl)) {
                      <video
                        [src]="form.imageUrl"
                        controls
                        playsinline
                        class="h-36 w-full rounded-xl border border-slate-200 bg-navy-950 object-contain"
                      ></video>
                    } @else {
                      <img [src]="form.imageUrl" alt="Selected preview" class="h-32 w-full object-cover rounded-xl border border-slate-200" />
                    }
                    <span class="text-xs font-semibold text-cobalt-700">
                      {{ selectedFileLabel() || 'Media selected — click to replace' }}
                    </span>
                  } @else {
                    <span class="rounded-full bg-cobalt-100 px-3 py-1 text-xs font-bold text-cobalt-700">Choose Image or Video</span>
                    <span class="text-[11px] text-slate-500">Images: JPG, PNG, WebP, GIF (max 5 MB) &bull; Videos: MP4, WebM, MOV (max 20 MB)</span>
                  }
                </label>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Category</label>
                <select [(ngModel)]="form.category" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm">
                  @for (cat of categories; track cat) {
                    <option [value]="cat">{{ cat }}</option>
                  }
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Title</label>
                <input [(ngModel)]="form.title" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-navy-800 mb-1">Caption</label>
                <input [(ngModel)]="form.caption" class="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm" />
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" (click)="modalOpen.set(false)" class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="button" (click)="save()" [disabled]="saving()" class="rounded-xl bg-cobalt-600 px-4 py-2 text-xs font-bold text-white hover:bg-cobalt-500 disabled:opacity-50">
                {{ saving() ? 'Uploading...' : editing() ? 'Update Media' : 'Upload Media' }}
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
  readonly selectedFileLabel = signal<string>('');

  form = {
    imageUrl: '',
    category: 'Events' as GalleryCategory,
    title: '',
    caption: '',
  };

  isVideo = isVideoMediaUrl;

  ngOnInit() {
    this.api.getGallery(false).subscribe({ next: (items) => this.items.set(items), error: () => {} });
  }

  openCreate() {
    this.editing.set(null);
    this.error.set(null);
    this.selectedFileLabel.set('');
    this.form = { imageUrl: '', category: 'Events', title: '', caption: '' };
    this.modalOpen.set(true);
  }

  openEdit(item: GalleryItem) {
    this.editing.set(item);
    this.error.set(null);
    this.selectedFileLabel.set(
      this.isVideo(item.imageUrl)
        ? 'Current video attached — click to replace'
        : 'Current image attached — click to replace'
    );
    this.form = {
      imageUrl: item.imageUrl,
      category: item.category,
      title: item.title || '',
      caption: item.caption || '',
    };
    this.modalOpen.set(true);
  }

  async onMediaSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.error.set(null);
    const isImg = file.type.startsWith('image/');
    const isVid =
      file.type.startsWith('video/') ||
      /\.(mp4|webm|ogg|ogv|mov|m4v|avi|mkv)$/i.test(file.name);

    if (!isImg && !isVid) {
      this.error.set('Please select a valid image (.jpg, .png, .webp) or video (.mp4, .webm, .mov) file.');
      input.value = '';
      return;
    }

    const maxBytes = isVid ? 20 * 1024 * 1024 : 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      this.error.set(
        isVid
          ? 'Video file size must be 20 MB or smaller.'
          : 'Image size must be 5 MB or smaller.'
      );
      input.value = '';
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      this.form.imageUrl = dataUrl;
      this.selectedFileLabel.set(`${file.name} (${formatFileSize(file.size)}) — click to change`);
    } catch {
      this.error.set('Could not read the selected media file.');
    }
  }

  save() {
    this.error.set(null);
    if (!this.form.imageUrl) {
      this.error.set('Please upload an image or video file before saving.');
      return;
    }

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
    if (!confirm('Remove this gallery item?')) return;
    this.api.deleteGalleryItem(id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i._id !== id)),
    });
  }
}
