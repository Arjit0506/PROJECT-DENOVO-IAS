import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { SeoService } from '../../../core/services/seo.service';
import {
  ENROLMENT_STEPS,
  FACULTY_MEMBERS,
  INSTITUTE_INFO,
  WHY_CHOOSE_PILLARS,
} from '../../../core/data/seed-data';
import { Course, Testimonial } from '../../../core/models/academy.models';
import { CourseCardComponent } from '../../../shared/components/course-card.component';
import { FacultyCardComponent } from '../../../shared/components/faculty-card.component';
import { TestimonialCarouselComponent } from '../../../shared/components/testimonial-carousel.component';
import { FaqAccordionComponent } from '../../../shared/components/faq-accordion.component';
import { ContactFormComponent } from '../../../shared/components/contact-form.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    CourseCardComponent,
    FacultyCardComponent,
    TestimonialCarouselComponent,
    FaqAccordionComponent,
    ContactFormComponent,
  ],
  template: `
    <!-- 1. Editorial Architectural Hero -->
    <section class="relative overflow-hidden navy-hero-gradient text-white">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 architectural-grid opacity-70"
      ></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/60 to-transparent"
      ></div>

      <div class="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Copy -->
          <div class="lg:col-span-7 space-y-6 animate-fade-up">
            <div class="pill-dark">
              <span class="h-1.5 w-1.5 rounded-full bg-teal-400"></span>
              <span>{{ info.tagline }}</span>
              <span class="text-white/30">&bull;</span>
              <span class="text-white">Old Rajender Nagar, New Delhi</span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold tracking-tight leading-[1.06]">
              Shaping Future
              <span class="block font-serif italic font-semibold editorial-gradient-text mt-1">
                Civil Servants
              </span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-normal">
              Your trusted partner in UPSC and Civil Services preparation.
              <span class="text-white font-semibold">{{ info.slogan }}</span>
            </p>

            <!-- 4 Official Brand Pillars -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              @for (pillar of info.pillars; track pillar) {
                <div class="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-center text-[10.5px] font-bold tracking-[0.14em] text-cobalt-200 backdrop-blur-sm">
                  {{ pillar }}
                </div>
              }
            </div>

            <div class="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                routerLink="/courses"
                class="btn-primary px-7 py-3.5 text-base"
              >
                Explore Courses &amp; Fees &rarr;
              </a>
              <a
                routerLink="/login"
                class="btn-ghost-light px-7 py-3.5 text-base"
              >
                Student Login
              </a>
            </div>

            <div class="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-slate-300 border-t border-white/10">
              <span class="inline-flex items-center gap-1.5"><span class="text-teal-400 font-bold">&#10003;</span> Novel Mains-cum-Prelims Approach</span>
              <span class="inline-flex items-center gap-1.5"><span class="text-teal-400 font-bold">&#10003;</span> 24+ Yrs History Optional Legacy</span>
              <span class="inline-flex items-center gap-1.5"><span class="text-teal-400 font-bold">&#10003;</span> 1-to-1 Personalised Mentorship</span>
            </div>
          </div>

          <!-- Right Executive Dossier Card -->
          <div class="lg:col-span-5">
            <div class="glass-navy rounded-3xl p-6 sm:p-8 space-y-6">
              <div class="flex items-center gap-4 border-b border-white/10 pb-5">
                <img
                  src="/images/logo.jpg"
                  alt="De Novo IAS Official Logo"
                  class="h-16 w-16 rounded-2xl object-contain bg-white p-1 shadow-md shrink-0"
                />
                <div>
                  <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-cobalt-300">
                    Official UPSC Centre
                  </p>
                  <h2 class="text-2xl font-extrabold text-white tracking-tight">DE NOVO IAS</h2>
                  <p class="text-xs font-semibold tracking-widest text-teal-300">
                    {{ info.tagline }}
                  </p>
                </div>
              </div>

              <!-- Director Spotlight -->
              <div class="flex items-center gap-4 rounded-2xl bg-white/[0.06] border border-white/10 p-4 backdrop-blur-sm">
                <img
                  [src]="info.director.photoUrl"
                  [alt]="info.director.name"
                  class="h-16 w-16 rounded-xl object-cover object-top ring-2 ring-cobalt-400/60 shrink-0"
                />
                <div class="min-w-0">
                  <p class="text-[10.5px] font-bold uppercase tracking-wider text-cobalt-300">
                    Director &amp; Lead Mentor
                  </p>
                  <p class="text-base font-extrabold text-white truncate">{{ info.director.name }}</p>
                  <p class="text-xs text-slate-300">{{ info.director.experience }} &bull; AMU Alumnus</p>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3.5">
                @for (stat of stats; track stat.label) {
                  <div class="rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:bg-white/[0.07] transition-colors">
                    <p class="text-xl sm:text-2xl font-extrabold text-white tabular-nums">{{ stat.value }}</p>
                    <p class="text-[11px] text-slate-300 mt-0.5">{{ stat.label }}</p>
                  </div>
                }
              </div>

              <div class="rounded-2xl bg-cobalt-600/20 border border-cobalt-400/30 p-4 flex items-center justify-between gap-3">
                <div class="text-xs">
                  <p class="font-bold text-white">77, FF, Old Rajender Nagar Market</p>
                  <p class="text-cobalt-200 font-semibold mt-0.5 tabular-nums">Office: {{ info.phoneDisplay }}</p>
                </div>
                <a
                  routerLink="/contact"
                  class="shrink-0 rounded-xl bg-white px-4 py-2 text-xs font-bold text-navy-900 hover:bg-cobalt-50 transition-colors"
                >
                  Visit Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Director's Desk Preview -->
    <section class="py-16 bg-white border-b border-slate-200/70">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-paper-50 via-white to-cobalt-50/40 p-7 sm:p-10 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-4">
            <div class="relative overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <img
                [src]="info.director.photoUrl"
                [alt]="info.director.name"
                class="h-80 w-full object-cover object-top"
              />
              <div class="bg-navy-950 text-white px-4 py-3.5 border-t border-white/10">
                <p class="font-bold text-sm text-white">{{ info.director.name }}</p>
                <p class="text-[11px] text-cobalt-300 font-medium">Director &bull; History Optional (24+ Yrs)</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-8 space-y-5">
            <span class="pill-editorial">
              Message From The Director
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
              A Commitment to Excellence in Civil Services Preparation
            </h2>
            <blockquote class="border-l-2 border-cobalt-500 pl-4 space-y-3 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p class="font-serif italic text-navy-900/90">
                &ldquo;{{ info.director.messageParagraphs[2] }}&rdquo;
              </p>
              <p>
                &ldquo;{{ info.director.messageParagraphs[3] }}&rdquo;
              </p>
            </blockquote>
            <div class="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                routerLink="/about"
                class="btn-ink"
              >
                Read Full Director&apos;s Message &rarr;
              </a>
              <a
                routerLink="/faculty"
                class="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-navy-900 hover:border-cobalt-300 hover:bg-cobalt-50/50 transition-colors"
              >
                Director &amp; Faculty Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Why Choose De Novo IAS -->
    <section class="py-20 paper-grid">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="text-center max-w-3xl mx-auto space-y-3">
          <span class="pill-editorial">
            Why Choose De Novo IAS?
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Six Pillars of Our Novel Preparation Approach
          </h2>
          <p class="text-base sm:text-lg text-slate-600">
            Every programme integrates concept clarity, PYQ mastery, structured answer writing, and ethical administrative mentorship.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (pillar of whyPillars; track pillar.title; let i = $index) {
            <div class="group rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cobalt-400/80 hover:shadow-xl space-y-3.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-block rounded-full bg-cobalt-50 border border-cobalt-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-cobalt-700">
                  {{ pillar.badge }}
                </span>
                <span class="font-serif italic text-lg font-bold text-slate-300 group-hover:text-cobalt-500 transition-colors tabular-nums">
                  0{{ i + 1 }}
                </span>
              </div>
              <h3 class="text-lg font-extrabold text-navy-900">{{ pillar.title }}</h3>
              <p class="text-sm text-slate-600 leading-relaxed">{{ pillar.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- 4. Featured Programmes 2026-2028 -->
    <section class="py-20 bg-white border-y border-slate-200/70">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="space-y-3 max-w-2xl">
            <span class="pill-editorial">
              Fee Structure 2026–2028
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              UPSC Programmes &amp; Batches
            </h2>
            <p class="text-slate-600">
              Choose from Integrated Target 2028, GS Mains 2027, History Optional 2027, or Flexible Weekend 1-to-1 Mentorship.
            </p>
          </div>
          <a
            routerLink="/courses"
            class="btn-primary self-start md:self-auto"
          >
            Full Fee Structure 2026–28 &rarr;
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (course of courses().slice(0, 5); track course._id) {
            <app-course-card [course]="course" />
          }
        </div>
      </div>
    </section>

    <!-- 5. How To Enrol Journey -->
    <section class="py-16 navy-hero-gradient text-white relative overflow-hidden">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-50"></div>
      <div class="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="text-center space-y-2.5">
          <span class="pill-dark">
            Simple Admissions Process
          </span>
          <h2 class="text-3xl font-extrabold tracking-tight">How To Enrol at De Novo IAS</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          @for (item of enrolmentSteps; track item.step) {
            <div class="glass-navy rounded-2xl p-6 space-y-3.5 hover:border-cobalt-400/50 transition-colors">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt-600 text-white font-extrabold text-sm shadow-cobalt tabular-nums">
                {{ item.step }}
              </span>
              <h3 class="text-lg font-bold text-white">{{ item.title }}</h3>
              <p class="text-xs text-slate-300 leading-relaxed">{{ item.detail }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- 6. Faculty & Institute Showcase -->
    <section class="py-20 bg-paper-100">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="space-y-3 max-w-2xl">
            <span class="pill-editorial">
              Faculty &amp; Campus
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Guidance Led by Experience &amp; Purpose
            </h2>
          </div>
          <a
            routerLink="/gallery"
            class="self-start md:self-auto rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-navy-900 hover:border-cobalt-300 hover:bg-cobalt-50/40 transition-colors"
          >
            View Campus Gallery &rarr;
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div class="lg:col-span-5">
            <app-faculty-card [member]="directorFaculty" />
          </div>
          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div class="group rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-card flex flex-col hover:border-cobalt-300 transition-colors">
              <div class="overflow-hidden h-52">
                <img src="/images/classroom.jpg" alt="De Novo IAS Classroom" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div class="p-5 flex-1">
                <span class="text-[11px] font-bold uppercase tracking-wider text-cobalt-600">Old Rajender Nagar</span>
                <h3 class="font-extrabold text-navy-900 mt-1">Focused Lecture Classroom</h3>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">Small-batch setting built for concept clarity and interactive PYQ discussions.</p>
              </div>
            </div>
            <div class="group rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-card flex flex-col hover:border-cobalt-300 transition-colors">
              <div class="overflow-hidden h-52">
                <img src="/images/mentorship-room.jpg" alt="1-to-1 Mentorship Room" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div class="p-5 flex-1">
                <span class="text-[11px] font-bold uppercase tracking-wider text-teal-600">Personalised Guidance</span>
                <h3 class="font-extrabold text-navy-900 mt-1">1-to-1 Mentorship Cabin</h3>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">Dedicated space for individual answer evaluation, strategy review, and doubt clearing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. Testimonials -->
    <section class="py-20 bg-white border-y border-slate-200/70">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <span class="pill-editorial">
            Aspirant Voices
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Student Perspectives &amp; Feedback
          </h2>
        </div>
        <app-testimonial-carousel [testimonials]="testimonials()" />
      </div>
    </section>

    <!-- 8. FAQ Section -->
    <section class="py-20 bg-paper-100">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <span class="pill-editorial">
            Admissions &amp; Pedagogy
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>
        <app-faq-accordion />
      </div>
    </section>

    <!-- 9. Contact Preview -->
    <section class="py-20 bg-white">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-3xl border border-navy-800/40 navy-hero-gradient text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div aria-hidden="true" class="pointer-events-none absolute inset-0 architectural-grid opacity-40"></div>
          <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div class="lg:col-span-5 space-y-6">
              <span class="pill-dark">
                Counseling &amp; Admissions
              </span>
              <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {{ info.slogan }}
              </h2>
              <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
                Visit our Old Rajender Nagar centre or request a 1-on-1 counseling session to plan your Target 2028, GS Mains, or History Optional journey.
              </p>
              <div class="space-y-3 text-sm text-slate-200 pt-2 border-t border-white/10">
                <p><strong class="text-cobalt-300">Office No:</strong> <span class="tabular-nums">{{ info.phoneDisplay }}</span></p>
                <p><strong class="text-cobalt-300">Email:</strong> {{ info.email }}</p>
                <p><strong class="text-cobalt-300">Address:</strong> {{ info.address }}</p>
              </div>
            </div>
            <div class="lg:col-span-7 rounded-2xl bg-white p-6 sm:p-8 text-navy-900 shadow-xl">
              <app-contact-form [compact]="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly seo = inject(SeoService);

  readonly info = INSTITUTE_INFO;
  readonly whyPillars = WHY_CHOOSE_PILLARS;
  readonly enrolmentSteps = ENROLMENT_STEPS;
  readonly directorFaculty = FACULTY_MEMBERS[0];

  readonly courses = signal<Course[]>([]);
  readonly testimonials = signal<Testimonial[]>([]);

  readonly stats = [
    { value: '24+ Yrs', label: 'History Optional Legacy' },
    { value: '5', label: 'Targeted UPSC Programmes' },
    { value: '1-to-1', label: 'Personalised Mentorship' },
    { value: 'ORN', label: 'Old Rajender Nagar Centre' },
  ];

  ngOnInit() {
    this.seo.update(
      'De Novo IAS | Dream · Prepare · Serve',
      'De Novo IAS — Old Rajender Nagar, New Delhi. Mains-cum-Prelims UPSC Coaching, History Optional (24+ Yrs), & 1-to-1 Mentorship by Liyakat Ali Ansari.'
    );
    this.api.getCourses().subscribe((data) => this.courses.set(data));
    this.api.getTestimonials().subscribe((data) => this.testimonials.set(data));
  }
}
