import { Component, Input, signal } from '@angular/core';
import { Testimonial } from '../../core/models/academy.models';

@Component({
  selector: 'app-testimonial-carousel',
  standalone: true,
  template: `
    @if (testimonials.length) {
      <div class="relative max-w-4xl mx-auto">
        <div class="glass-panel rounded-3xl p-8 sm:p-12 border border-gold-300/40 relative overflow-hidden">
          <div class="space-y-6 relative z-10">
            <div class="flex items-center gap-1 text-gold-500 text-lg">
              @for (star of getStars(current.rating || 5); track star) {
                <span>&#9733;</span>
              }
            </div>

            <blockquote class="text-lg sm:text-xl font-medium text-navy-900 leading-relaxed">
              &ldquo;{{ current.message }}&rdquo;
            </blockquote>

            <div class="pt-4 border-t border-slate-200/80">
              <p class="text-base font-bold text-navy-900">{{ current.studentName }}</p>
              <p class="text-xs font-semibold text-gold-700">
                {{ current.rank || 'UPSC Aspirant' }}
                @if (current.course) {
                  <span> &bull; {{ current.course }}</span>
                }
              </p>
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
                    class="h-2.5 rounded-full transition-all"
                    [class]="i === index() ? 'w-8 bg-navy-800' : 'w-2.5 bg-slate-300 hover:bg-gold-400'"
                  ></button>
                }
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="prev()"
                  aria-label="Previous testimonial"
                  class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-800 hover:bg-navy-800 hover:text-white transition-colors"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  (click)="next()"
                  aria-label="Next testimonial"
                  class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-800 hover:bg-navy-800 hover:text-white transition-colors"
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
