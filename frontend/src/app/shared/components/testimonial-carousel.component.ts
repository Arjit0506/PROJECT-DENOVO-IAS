import { Component, Input, signal } from '@angular/core';
import { Testimonial } from '../../core/models/academy.models';

@Component({
  selector: 'app-testimonial-carousel',
  standalone: true,
  template: `
    @if (testimonials.length) {
      <div class="relative max-w-4xl mx-auto">
        <div class="rounded-3xl bg-white p-8 sm:p-12 border border-slate-200/90 shadow-card relative overflow-hidden">
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -top-6 right-6 font-serif text-[140px] leading-none text-cobalt-100/70 select-none"
          >
            &rdquo;
          </div>
          <div class="space-y-6 relative z-10">
            <div class="flex items-center gap-1 text-cobalt-600 text-base">
              @for (star of getStars(current.rating || 5); track star) {
                <span>&#9733;</span>
              }
            </div>

            <blockquote class="font-serif italic text-xl sm:text-2xl font-medium text-navy-900 leading-relaxed">
              &ldquo;{{ current.message }}&rdquo;
            </blockquote>

            <div class="pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
              <div>
                <p class="text-base font-extrabold text-navy-900">{{ current.studentName }}</p>
                <p class="text-xs font-bold text-cobalt-600 mt-0.5">
                  {{ current.rank || 'UPSC Aspirant' }}
                  @if (current.course) {
                    <span class="text-slate-400 font-medium"> &bull; {{ current.course }}</span>
                  }
                </p>
              </div>
              <span class="hidden sm:inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-[11px] font-bold text-teal-700">
                Verified Aspirant
              </span>
            </div>
          </div>

          @if (testimonials.length > 1) {
            <div class="mt-8 flex items-center justify-between">
              <div class="flex items-center gap-2">
                @for (t of testimonials; track t._id; let i = $index) {
                  <button
                    type="button"
                    (click)="index.set(i)"
                    [attr.aria-label]="'View testimonial ' + (i + 1)"
                    class="h-2 rounded-full transition-all duration-300"
                    [class]="i === index() ? 'w-8 bg-cobalt-600' : 'w-2 bg-slate-300 hover:bg-cobalt-300'"
                  ></button>
                }
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="prev()"
                  aria-label="Previous testimonial"
                  class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  (click)="next()"
                  aria-label="Next testimonial"
                  class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors"
                >
                  &rarr;
                </button>
              </div>
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class TestimonialCarouselComponent {
  @Input({ required: true }) testimonials: Testimonial[] = [];
  readonly index = signal(0);

  get current(): Testimonial {
    return this.testimonials[this.index()] || this.testimonials[0];
  }

  getStars(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i);
  }

  prev() {
    this.index.update((i) => (i === 0 ? this.testimonials.length - 1 : i - 1));
  }

  next() {
    this.index.update((i) => (i === this.testimonials.length - 1 ? 0 : i + 1));
  }
}
