import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course } from '../../core/models/academy.models';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div
      class="group h-full flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/80 hover:shadow-xl"
    >
      <div class="h-1.5 w-full bg-gradient-to-r from-navy-800 via-navy-600 to-gold-500"></div>
      <div class="p-6 space-y-3 pb-4">
        <div class="flex items-center justify-between gap-2">
          <span
            class="inline-flex items-center rounded-full border border-gold-300 bg-gold-50 px-3 py-0.5 text-xs font-semibold text-gold-800"
          >
            {{ course.category || 'UPSC CSE' }}
          </span>
          <span
            class="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700 bg-navy-50 px-2.5 py-1 rounded-full"
          >
            {{ course.duration }}
          </span>
        </div>
        <h3 class="text-xl font-bold text-navy-900 group-hover:text-navy-600 transition-colors">
          {{ course.title }}
        </h3>
      </div>

      <div class="px-6 flex-1 space-y-4 pb-6">
        <p class="text-sm leading-relaxed text-slate-600">{{ course.description }}</p>

        @if (course.highlights?.length) {
          <ul class="space-y-2 pt-2 border-t border-slate-100">
            @for (item of course.highlights?.slice(0, 4); track item) {
              <li class="flex items-start gap-2 text-xs font-medium text-slate-700">
                <span class="text-gold-600 font-bold mt-0.5">&#10003;</span>
                <span>{{ item }}</span>
              </li>
            }
          </ul>
        }
      </div>

      <div class="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3 bg-slate-50/50">
        <div class="text-xs text-slate-500">
          <span class="block font-semibold text-navy-800">{{ course.mode || 'Offline + Online' }}</span>
          @if (course.fee) {
            <span class="block mt-0.5 font-bold text-navy-900">{{ course.fee }}</span>
          }
        </div>
        <a
          routerLink="/contact"
          class="inline-flex items-center gap-1.5 rounded-lg bg-navy-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-700 transition-colors"
        >
          Enquire &rarr;
        </a>
      </div>
    </div>
  `,
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
}
