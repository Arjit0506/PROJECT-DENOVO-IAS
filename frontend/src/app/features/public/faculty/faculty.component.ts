import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../core/services/seo.service';
import { FACULTY_MEMBERS, INSTITUTE_INFO, MENTORSHIP_CELLS } from '../../../core/data/seed-data';
import { FacultyCardComponent } from '../../../shared/components/faculty-card.component';

@Component({
  selector: 'app-faculty',
  standalone: true,
  imports: [RouterLink, FacultyCardComponent],
  template: `
    <div class="pb-20">
      <section class="navy-hero-gradient text-white py-20">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span class="inline-block rounded-full bg-gold-500/20 border border-gold-400/30 px-4 py-1 text-xs font-bold uppercase tracking-widest text-gold-300">
            Director &amp; Faculty
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight">Academic Leadership &amp; Mentorship</h1>
          <p class="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg">
            Led personally by Director Liyakat Ali Ansari — bringing over 24 years of History Optional and Mains-cum-Prelims mentorship excellence.
          </p>
        </div>
      </section>

      <section class="py-16 bg-slate-50/70">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <!-- Featured Director & Lead Faculty -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
            <div class="lg:col-span-5">
              <app-faculty-card [member]="director" />
            </div>
            <div class="lg:col-span-7 space-y-5">
              <span class="inline-block rounded-full bg-gold-50 border border-gold-300 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-800">
                Lead Faculty Profile
              </span>
              <h2 class="text-3xl font-extrabold text-navy-900">{{ director.name }}</h2>
              <p class="text-sm font-semibold text-gold-700">{{ director.designation }}</p>
              <p class="text-slate-600 leading-relaxed">
                An alumnus of <strong>Aligarh Muslim University (AMU)</strong> with Graduation and Post-Graduation in History, Liyakat Ali Ansari has dedicated <strong>over 24 years</strong> to teaching History Optional and mentoring Civil Services aspirants across India.
              </p>
              <p class="text-slate-600 leading-relaxed">
                His novel <strong>Mains-cum-Prelims Approach</strong> bridges foundational concept building, PYQ-centric clarity, current affairs analysis, and structured answer-writing practice right from the start of preparation.
              </p>
              <div class="pt-2 flex flex-wrap gap-3">
                <a routerLink="/about" class="rounded-xl bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-700">
                  Read Director&apos;s Message
                </a>
                <a routerLink="/contact" class="rounded-xl border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                  Book 1-to-1 Counseling
                </a>
              </div>
            </div>
          </div>

          <!-- Academic & Evaluation Cells -->
          <div class="space-y-6">
            <div class="text-center max-w-2xl mx-auto">
              <h2 class="text-2xl sm:text-3xl font-extrabold text-navy-900">
                Specialized Academic &amp; Evaluation Wings
              </h2>
              <p class="text-sm text-slate-600 mt-1">
                Supporting every aspirant across GS Mains, History Optional, Prelims, and 1-to-1 Mentorship.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              @for (cell of cells; track cell.title) {
                <div class="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm hover:border-gold-400 transition-colors">
                  <span class="inline-block rounded-full bg-navy-50 px-3 py-0.5 text-xs font-semibold text-navy-700">
                    {{ cell.focus }}
                  </span>
                  <h3 class="text-lg font-bold text-navy-900">{{ cell.title }}</h3>
                  <p class="text-xs font-semibold text-gold-700">{{ cell.lead }}</p>
                  <p class="text-sm text-slate-600 leading-relaxed">{{ cell.description }}</p>
                </div>
              }
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class FacultyComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly info = INSTITUTE_INFO;
  readonly director = FACULTY_MEMBERS[0];
  readonly cells = MENTORSHIP_CELLS;

  ngOnInit() {
    this.seo.update(
      'Director & Faculty — Liyakat Ali Ansari',
      'Meet Liyakat Ali Ansari, Director & Lead History Optional Faculty (24+ years experience, AMU alumnus) at De Novo IAS.'
    );
  }
}
