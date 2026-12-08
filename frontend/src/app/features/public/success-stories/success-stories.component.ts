import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { SeoService } from '../../../core/services/seo.service';
import { SuccessStory, Testimonial } from '../../../core/models/academy.models';
import { TestimonialCarouselComponent } from '../../../shared/components/testimonial-carousel.component';

@Component({
  selector: 'app-success-stories',
  standalone: true,
  imports: [TestimonialCarouselComponent],
  template: `
    <div class="pb-20">
      <section class="navy-hero-gradient text-white py-20 relative overflow-hidden">
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-60"></div>
        <div class="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span class="pill-dark">
            Mentorship &amp; Outcomes
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight">Success Stories &amp; Aspirant Voices</h1>
          <p class="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg">
            Built on 24+ years of result-oriented History Optional and Civil Services mentorship.
          </p>
        </div>
      </section>

      <section class="py-16 bg-paper-100">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
            @for (story of stories(); track story._id) {
              <div class="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start shadow-card hover:border-cobalt-400 transition-all hover:shadow-xl">
                <img
                  [src]="story.imageUrl || '/images/director.jpg'"
                  [alt]="story.studentName"
                  class="h-28 w-28 rounded-2xl object-cover object-top ring-2 ring-cobalt-400/60 shrink-0"
                />
                <div class="space-y-3">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold text-cobalt-700">
                      {{ story.rank }}
                    </span>
                    @if (story.year) {
                      <span class="rounded-full bg-paper-100 border border-paper-300/60 px-3 py-0.5 text-xs font-semibold text-navy-900 tabular-nums">
                        {{ story.year }}
                      </span>
                    }
                  </div>
                  <div>
                    <h2 class="text-xl font-extrabold text-navy-900">{{ story.studentName }}</h2>
                    @if (story.optionalSubject) {
                      <p class="text-xs font-semibold text-slate-500 mt-0.5">{{ story.optionalSubject }}</p>
                    }
                  </div>
                  <p class="text-sm text-slate-600 leading-relaxed">{{ story.description }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <section class="py-16 bg-white">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div class="text-center">
            <h2 class="text-3xl font-extrabold text-navy-900 tracking-tight">Student Perspectives</h2>
          </div>
          <app-testimonial-carousel [testimonials]="testimonials()" />
        </div>
      </section>
    </div>
  `,
})
export class SuccessStoriesComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly seo = inject(SeoService);

  readonly stories = signal<SuccessStory[]>([]);
  readonly testimonials = signal<Testimonial[]>([]);

  ngOnInit() {
    this.seo.update(
      'Success Stories & Testimonials',
      'Mentorship outcomes, 24+ years History Optional legacy, and student reflections at De Novo IAS.'
    );
    this.api.getSuccessStories().subscribe((s) => this.stories.set(s));
    this.api.getTestimonials().subscribe((t) => this.testimonials.set(t));
  }
}
