import { Component, Input } from '@angular/core';
import { FacultyMember } from '../../core/models/academy.models';

@Component({
  selector: 'app-faculty-card',
  standalone: true,
  template: `
    <div
      class="group h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cobalt-400/70 hover:shadow-xl"
    >
      <div class="relative h-64 w-full overflow-hidden bg-navy-900">
        <img
          [src]="member.imageUrl"
          [alt]="member.name"
          loading="lazy"
          class="h-full w-full object-cover object-[center_22%] transition-transform duration-500 group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/20 to-transparent"></div>
        <div class="absolute bottom-3.5 left-4 right-4">
          <span
            class="inline-flex items-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md px-3 py-0.5 text-xs font-semibold text-white shadow-sm"
          >
            {{ member.subject }}
          </span>
        </div>
      </div>

      <div class="p-6 space-y-3">
        <div>
          <h3 class="text-lg font-extrabold text-navy-900">{{ member.name }}</h3>
          <p class="text-xs font-bold text-cobalt-600 mt-0.5">{{ member.designation }}</p>
        </div>

        <p class="text-sm text-slate-600 leading-relaxed">{{ member.bio }}</p>

        <div class="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
          <p class="font-bold text-navy-900">{{ member.experience }}</p>
          <p>{{ member.qualifications }}</p>
        </div>
      </div>
    </div>
  `,
})
export class FacultyCardComponent {
  @Input({ required: true }) member!: FacultyMember;
}
