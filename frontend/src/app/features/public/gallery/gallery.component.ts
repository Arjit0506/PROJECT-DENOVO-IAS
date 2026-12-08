import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { SeoService } from '../../../core/services/seo.service';
import { GalleryCategory, GalleryItem } from '../../../core/models/academy.models';
import { isVideoMediaUrl } from '../../../core/utils/file.utils';

@Component({
  selector: 'app-gallery',
  standalone: true,
  template: `
    <div class="pb-20">
      <section class="navy-hero-gradient text-white py-20 relative overflow-hidden">
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-60"></div>
        <div class="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span class="pill-dark">
            Campus Life &amp; Events
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight">De Novo IAS Gallery</h1>
          <p class="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg">
            Highlights from ranker felicitations, policy seminars, answer writing workshops, and our study halls.
          </p>
        </div>
      </section>

      <section class="py-16 bg-paper-100">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-wrap items-center justify-center gap-2">
            @for (cat of categories; track cat) {
              <button
                type="button"
                (click)="selectedCategory.set(cat)"
                class="rounded-full px-4 py-2 text-sm font-bold transition-all"
                [class]="
                  selectedCategory() === cat
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-navy-900 hover:border-cobalt-400'
                "
              >
                {{ cat }}
              </button>
            }
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (item of filtered(); track item._id) {
              <div
                (click)="activeItem.set(item)"
                class="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card hover:shadow-xl hover:border-cobalt-400/70 transition-all"
              >
                <div class="relative h-64 w-full overflow-hidden bg-navy-950">
                  @if (isVideo(item.imageUrl)) {
                    <video
                      [src]="item.imageUrl"
                      muted
                      playsinline
                      preload="metadata"
                      class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    ></video>
                    <span class="absolute top-3.5 right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cobalt-600/90 text-white shadow-lg">
                      &#9654;
                    </span>
                  } @else {
                    <img
                      [src]="item.imageUrl"
                      [alt]="item.title || item.category"
                      class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  }
                  <div class="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/20 to-transparent"></div>
                  <div class="absolute bottom-4 left-4 right-4 space-y-1.5">
                    <span class="inline-block rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3 py-0.5 text-xs font-semibold text-white">
                      {{ item.category }}
                    </span>
                    <h3 class="text-base font-bold text-white">{{ item.title || 'De Novo Campus Moment' }}</h3>
                    @if (item.caption) {
                      <p class="text-xs text-slate-200 line-clamp-2">{{ item.caption }}</p>
                    }
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      @if (activeItem(); as preview) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 backdrop-blur-sm p-4"
          (click)="activeItem.set(null)"
        >
          <div
            class="max-w-3xl w-full rounded-2xl bg-white p-6 shadow-2xl space-y-4"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <span class="inline-block rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700 mb-1">
                  {{ preview.category }}
                </span>
                <h3 class="text-xl font-extrabold text-navy-900">{{ preview.title }}</h3>
                @if (preview.caption) {
                  <p class="text-sm text-slate-500">{{ preview.caption }}</p>
                }
              </div>
              <button
                type="button"
                (click)="activeItem.set(null)"
                class="rounded-lg px-2.5 py-1 text-slate-500 hover:bg-slate-100 font-bold"
              >
                &#10005;
              </button>
            </div>
            @if (isVideo(preview.imageUrl)) {
              <video
                [src]="preview.imageUrl"
                controls
                autoplay
                playsinline
                class="w-full max-h-[460px] rounded-xl bg-navy-950"
              ></video>
            } @else {
              <img
                [src]="preview.imageUrl"
                [alt]="preview.title || preview.category"
                class="w-full max-h-[460px] object-cover rounded-xl"
              />
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class GalleryComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly seo = inject(SeoService);

  readonly categories: ('All' | GalleryCategory)[] = [
    'All',
    'Events',
    'Seminars',
    'Workshops',
    'Institute Photos',
  ];
  readonly items = signal<GalleryItem[]>([]);
  readonly selectedCategory = signal<'All' | GalleryCategory>('All');
  readonly activeItem = signal<GalleryItem | null>(null);
  isVideo = isVideoMediaUrl;

  readonly filtered = computed(() => {
    const cat = this.selectedCategory();
    const list = this.items();
    return cat === 'All' ? list : list.filter((i) => i.category === cat);
  });

  ngOnInit() {
    this.seo.update(
      'Campus Gallery',
      'Explore events, national seminars, Mains workshops, and campus facilities at De Novo IAS Academy.'
    );
    this.api.getGallery().subscribe((data) => this.items.set(data));
  }
}
