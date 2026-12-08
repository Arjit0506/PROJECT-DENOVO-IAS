import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course } from '../../core/models/academy.models';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article
      class="group h-full flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cobalt-400/70 hover:shadow-xl"
    >
      <div class="h-1 w-full bg-gradient-to-r from-navy-900 via-cobalt-600 to-teal-500"></div>
      <div class="p-6 space-y-3 pb-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span
            class="inline-flex items-center rounded-full border border-cobalt-200 bg-cobalt-50 px-3 py-0.5 text-[11px] font-bold text-cobalt-700"
          >
            {{ course.category || 'UPSC CSE' }}
          </span>
          <span
            class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-paper-100 border border-paper-300/60 px-2.5 py-0.5 rounded-full"
          >
            {{ course.duration }}
          </span>
        </div>
        <h3 class="text-lg sm:text-xl font-extrabold text-navy-900 group-hover:text-cobalt-700 transition-colors leading-snug">
          {{ course.title }}
        </h3>
      </div>

      <div class="px-6 flex-1 space-y-4 pb-6">
        <p class="text-sm leading-relaxed text-slate-600">{{ course.description }}</p>

        @if (course.highlights?.length) {
          <ul class="space-y-2 pt-3 border-t border-slate-100">
            @for (item of course.highlights?.slice(0, 4); track item) {
              <li class="flex items-start gap-2.5 text-xs font-medium text-slate-700">
                <span class="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600 font-bold text-[10px]">
                  &#10003;
                </span>
                <span>{{ item }}</span>
              </li>
            }
          </ul>
        }
      </div>

      <div class="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3 bg-paper-50">
        <div class="text-xs text-slate-500">
          <span class="block font-semibold text-slate-600">{{ course.mode || 'Offline + Online' }}</span>
          @if (course.fee) {
            <span class="block mt-0.5 text-base font-extrabold text-navy-900 tabular-nums">{{ course.fee }}</span>
          }
        </div>
        <a
          routerLink="/contact"
          class="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-bold text-white group-hover:bg-cobalt-600 transition-colors"
        >
          Enquire <span class="transition-transform group-hover:translate-x-0.5">&rarr;</span>
        </a>
      </div>
    </article>
  `,
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
}
