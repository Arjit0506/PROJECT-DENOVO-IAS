import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../core/services/seo.service';
import { INSTITUTE_INFO, WHY_CHOOSE_PILLARS } from '../../../core/data/seed-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="pb-20">
      <section class="navy-hero-gradient text-white py-20 relative overflow-hidden">
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-60"></div>
        <div class="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span class="pill-dark">
            {{ info.tagline }}
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight">About De Novo IAS</h1>
          <p class="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg">
            A Centre of Excellence in Civil Services Preparation in Old Rajender Nagar, New Delhi — guided by conceptual clarity, innovative methodology, and ethical foundation.
          </p>
        </div>
      </section>

      <!-- Institute Overview -->
      <section class="py-16 bg-white border-b border-slate-200/70">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="pill-editorial">
              Institute Overview
            </span>
            <h2 class="text-3xl font-extrabold text-navy-900 tracking-tight">
              Novel Mains-cum-Prelims Approach &amp; Ethical Foundation
            </h2>
            <p class="text-slate-600 leading-relaxed">
              Located at <strong class="text-navy-900">{{ info.address }}</strong>, De Novo IAS is founded on the belief that preparing for the Civil Services Examination is not merely an academic pursuit—it is a commitment to serving society, upholding constitutional values, and contributing to nation-building.
            </p>
            <p class="text-slate-600 leading-relaxed">
              Rather than treating Prelims and Mains as isolated hurdles, we integrate both from the beginning—focusing on concept mastery, PYQ-based analysis, answer-writing discipline, and personalised 1-to-1 mentorship.
            </p>
            <div class="grid grid-cols-3 gap-4 pt-2">
              <div class="rounded-2xl border border-slate-200 bg-paper-50 p-4 text-center">
                <p class="text-2xl font-extrabold text-navy-900 tabular-nums">24+ Yrs</p>
                <p class="text-xs font-semibold text-slate-500 mt-1">Teaching Legacy</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-paper-50 p-4 text-center">
                <p class="text-2xl font-extrabold text-cobalt-600">AMU</p>
                <p class="text-xs font-semibold text-slate-500 mt-1">Director Alumni</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-paper-50 p-4 text-center">
                <p class="text-2xl font-extrabold text-teal-600 tabular-nums">1-to-1</p>
                <p class="text-xs font-semibold text-slate-500 mt-1">Mentorship</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 space-y-4">
            <div class="relative h-[340px] rounded-3xl overflow-hidden shadow-xl border border-slate-200">
              <img src="/images/director-cabin.jpg" alt="De Novo IAS Director Cabin" class="h-full w-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-900/20 to-transparent"></div>
              <div class="absolute bottom-5 left-6 right-6 text-white">
                <p class="text-xs font-bold uppercase tracking-widest text-cobalt-300">Old Rajender Nagar Market, New Delhi</p>
                <p class="text-lg font-bold mt-0.5">De Novo IAS Counselling &amp; Mentorship Centre</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Vision & Mission -->
      <section class="py-16 bg-paper-100">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-card space-y-4">
            <span class="inline-block rounded-full bg-cobalt-50 border border-cobalt-200 px-3 py-0.5 text-xs font-bold uppercase text-cobalt-700">Vision</span>
            <h2 class="text-2xl font-extrabold text-navy-900">Our Vision</h2>
            <p class="text-slate-600 leading-relaxed">
              To nurture competent, confident, and ethically responsible future civil servants who serve society, uphold constitutional values, and contribute meaningfully to nation-building.
            </p>
          </div>
          <div class="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-card space-y-4">
            <span class="inline-block rounded-full bg-teal-50 border border-teal-200 px-3 py-0.5 text-xs font-bold uppercase text-teal-700">Mission</span>
            <h2 class="text-2xl font-extrabold text-navy-900">Our Mission</h2>
            <p class="text-slate-600 leading-relaxed">
              To establish De Novo IAS as a Centre of Excellence in Civil Services Preparation, where quality teaching, innovative Mains-cum-Prelims methodologies, and personalised mentorship transform aspirations into achievements.
            </p>
          </div>
        </div>
      </section>

      <!-- Full Message from the Director -->
      <section class="py-16 bg-white">
        <div class="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="rounded-3xl navy-hero-gradient text-white p-8 sm:p-12 shadow-2xl border border-white/10 space-y-8 relative overflow-hidden">
            <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-40"></div>
            <div class="relative flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div class="w-full md:w-64 shrink-0 space-y-3">
                <img
                  [src]="info.director.photoUrl"
                  [alt]="info.director.name"
                  class="h-72 w-full rounded-2xl object-cover object-top ring-2 ring-cobalt-400/50 shadow-lg"
                />
                <div class="rounded-xl bg-white/[0.07] border border-white/15 p-3.5 text-center backdrop-blur-sm">
                  <p class="font-bold text-white">{{ info.director.name }}</p>
                  <p class="text-xs text-cobalt-300 mt-0.5">Director, De Novo IAS</p>
                  <p class="text-[11px] text-slate-400 mt-1">{{ info.director.qualifications }}</p>
                </div>
              </div>

              <div class="space-y-4 flex-1">
                <span class="pill-dark">
                  Message from the Director
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  A Commitment to Excellence in Civil Services Preparation
                </h2>
                <p class="font-serif italic text-base text-cobalt-200">Dear Civil Services Aspirants,</p>
                <div class="space-y-3.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                  @for (para of info.director.messageParagraphs; track para) {
                    <p>{{ para }}</p>
                  }
                </div>
                <div class="pt-4 border-t border-white/15">
                  <p class="text-xs text-slate-300">With best wishes and blessings,</p>
                  <p class="font-serif italic text-lg font-bold text-cobalt-300 mt-1">{{ info.director.name }}</p>
                  <p class="text-xs text-slate-400">Director, De Novo IAS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Academic Excellence -->
      <section class="py-12 bg-paper-100 text-center">
        <div class="container mx-auto max-w-7xl px-4 space-y-8">
          <h2 class="text-3xl font-extrabold text-navy-900 tracking-tight">Academic Excellence Pillars</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            @for (item of pillars; track item.title) {
              <div class="rounded-2xl border border-slate-200/90 bg-white p-6 space-y-2 shadow-sm hover:border-cobalt-300 transition-colors">
                <span class="text-[11px] font-bold uppercase tracking-wider text-cobalt-600">{{ item.badge }}</span>
                <h3 class="font-extrabold text-navy-900">{{ item.title }}</h3>
                <p class="text-sm text-slate-600 leading-relaxed">{{ item.description }}</p>
              </div>
            }
          </div>
          <a
            routerLink="/courses"
            class="btn-primary px-7 py-3.5"
          >
            View 2026–2028 Programmes &amp; Fee Structure
          </a>
        </div>
      </section>
    </div>
  `,
})
export class AboutComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly info = INSTITUTE_INFO;
  readonly pillars = WHY_CHOOSE_PILLARS;

  ngOnInit() {
    this.seo.update(
      'About Us & Director Message',
      'Read the Message from Director Liyakat Ali Ansari (AMU Alumnus, 24+ years UPSC teaching experience) and explore the Vision & Mission of De Novo IAS.'
    );
  }
}
