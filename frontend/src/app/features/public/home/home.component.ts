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
    <!-- 1. Executive Hero Section -->
    <section class="relative overflow-hidden navy-hero-gradient text-white">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 opacity-[0.07]"
        style="background-image: radial-gradient(#C89B3C 1px, transparent 1px), radial-gradient(#FFFFFF 1px, transparent 1px); background-size: 38px 38px; background-position: 0 0, 19px 19px;"
      ></div>

      <div class="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Copy -->
          <div class="lg:col-span-7 space-y-6 animate-fade-up">
            <div class="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-300 backdrop-blur-sm">
              <span>{{ info.tagline }}</span>
              <span class="text-gold-400">&bull;</span>
              <span class="text-white">Old Rajender Nagar, New Delhi</span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Shaping Future <span class="gold-gradient-text">Civil Servants</span>
            </h1>

            <p class="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed font-medium">
              Your trusted partner in UPSC and Civil Services preparation.
              <span class="text-gold-300 font-semibold">{{ info.slogan }}</span>
            </p>

            <!-- 4 Official Brand Pillars -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              @for (pillar of info.pillars; track pillar) {
                <div class="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-center text-[11px] font-bold tracking-wider text-gold-200 backdrop-blur-sm">
                  {{ pillar }}
                </div>
              }
            </div>

            <div class="flex flex-wrap items-center gap-4 pt-2">
              <a
                routerLink="/courses"
                class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-7 py-3.5 text-base font-bold text-navy-900 shadow-gold hover:from-gold-400 hover:to-gold-300 transition-all"
              >
                Explore Courses &amp; Fees &rarr;
              </a>
              <a
                routerLink="/login"
                class="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all"
              >
                Student Login
              </a>
            </div>

            <div class="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-300">
              <span>&#10003; Novel Mains-cum-Prelims Approach</span>
              <span>&#10003; 24+ Yrs History Optional Legacy</span>
              <span>&#10003; 1-to-1 Personalised Mentorship</span>
            </div>
          </div>

          <!-- Right Executive Brand & Director Card -->
          <div class="lg:col-span-5">
            <div class="glass-navy rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div class="flex items-center gap-4 border-b border-white/15 pb-5">
                <img
                  src="/images/logo.jpg"
                  alt="De Novo IAS Official Logo"
                  class="h-16 w-16 rounded-2xl object-contain bg-white p-1 shadow-md shrink-0"
                />
                <div>
                  <p class="text-xs font-bold uppercase tracking-widest text-gold-400">
                    Official UPSC Centre
                  </p>
                  <h2 class="text-2xl font-extrabold text-white">DE NOVO IAS</h2>
                  <p class="text-xs font-semibold tracking-widest text-gold-300">
                    {{ info.tagline }}
                  </p>
                </div>
              </div>

              <!-- Director Spotlight -->
              <div class="flex items-center gap-4 rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-sm">
                <img
                  [src]="info.director.photoUrl"
                  [alt]="info.director.name"
                  class="h-16 w-16 rounded-xl object-cover object-top border-2 border-gold-400 shrink-0"
                />
                <div class="min-w-0">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-gold-300">
                    Director &amp; Lead Mentor
                  </p>
                  <p class="text-base font-extrabold text-white truncate">{{ info.director.name }}</p>
                  <p class="text-xs text-slate-300">{{ info.director.experience }} &bull; AMU Alumnus</p>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3.5">
                @for (stat of stats; track stat.label) {
                  <div class="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                    <p class="text-xl sm:text-2xl font-extrabold text-gold-300">{{ stat.value }}</p>
                    <p class="text-[11px] text-slate-300 mt-0.5">{{ stat.label }}</p>
                  </div>
                }
              </div>

              <div class="rounded-2xl bg-gradient-to-r from-gold-500/20 to-navy-700/60 border border-gold-400/30 p-4 flex items-center justify-between gap-3">
                <div class="text-xs">
                  <p class="font-bold text-white">77, FF, Old Rajender Nagar Market</p>
                  <p class="text-gold-300 font-semibold mt-0.5">Office: {{ info.phoneDisplay }}</p>
                </div>
                <a
                  routerLink="/contact"
                  class="shrink-0 rounded-lg bg-gold-500 px-3.5 py-2 text-xs font-bold text-navy-900 hover:bg-gold-400"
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
    <section class="py-16 bg-white border-b border-slate-100">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-gold-50/40 p-7 sm:p-10 shadow-glass grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-4">
            <div class="relative overflow-hidden rounded-2xl border-2 border-gold-400/60 shadow-lg">
              <img
                [src]="info.director.photoUrl"
                [alt]="info.director.name"
                class="h-80 w-full object-cover object-top"
              />
              <div class="bg-navy-900 text-white px-4 py-3">
                <p class="font-bold text-sm text-gold-300">{{ info.director.name }}</p>
                <p class="text-[11px] text-slate-300">Director &bull; History Optional (24+ Yrs)</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-8 space-y-4">
            <span class="inline-block rounded-full bg-gold-100 border border-gold-300 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-800">
              Message From The Director
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-navy-900">
              A Commitment to Excellence in Civil Services Preparation
            </h2>
            <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
              &ldquo;{{ info.director.messageParagraphs[2] }}&rdquo;
            </p>
            <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
              &ldquo;{{ info.director.messageParagraphs[3] }}&rdquo;
            </p>
            <div class="pt-2 flex flex-wrap items-center gap-4">
              <a
                routerLink="/about"
                class="rounded-xl bg-navy-800 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-700 transition-colors"
              >
                Read Full Director&apos;s Message &rarr;
              </a>
              <a
                routerLink="/faculty"
                class="rounded-xl border border-navy-200 bg-white px-6 py-3 text-sm font-semibold text-navy-800 hover:bg-navy-50 transition-colors"
              >
                Director &amp; Faculty Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Why Choose De Novo IAS -->
    <section class="py-20 bg-slate-50/70">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="text-center max-w-3xl mx-auto space-y-3">
          <span class="inline-block rounded-full bg-gold-50 border border-gold-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-700">
            Why Choose De Novo IAS?
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900">
            Six Pillars of Our Novel Preparation Approach
          </h2>
          <p class="text-base sm:text-lg text-slate-600">
            Every programme integrates concept clarity, PYQ mastery, structured answer writing, and ethical administrative mentorship.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (pillar of whyPillars; track pillar.title) {
            <div class="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/70 hover:shadow-lg space-y-3">
              <span class="inline-block rounded-full bg-navy-50 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-navy-700">
                {{ pillar.badge }}
              </span>
              <h3 class="text-lg font-bold text-navy-900">{{ pillar.title }}</h3>
              <p class="text-sm text-slate-600 leading-relaxed">{{ pillar.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- 4. Featured Programmes 2026-2028 -->
    <section class="py-20 bg-white">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="space-y-3 max-w-2xl">
            <span class="inline-block rounded-full bg-gold-50 border border-gold-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-700">
              Fee Structure 2026–2028
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900">
              UPSC Programmes &amp; Batches
            </h2>
            <p class="text-slate-600">
              Choose from Integrated Target 2028, GS Mains 2027, History Optional 2027, or Flexible Weekend 1-to-1 Mentorship.
            </p>
          </div>
          <a
            routerLink="/courses"
            class="self-start md:self-auto rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-bold text-navy-900 shadow-gold"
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
    <section class="py-16 navy-hero-gradient text-white">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="text-center space-y-2">
          <span class="inline-block rounded-full bg-gold-500/20 border border-gold-400/30 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-300">
            Simple Admissions Process
          </span>
          <h2 class="text-3xl font-extrabold">How To Enrol at De Novo IAS</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          @for (item of enrolmentSteps; track item.step) {
            <div class="glass-navy rounded-2xl p-6 space-y-3">
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-navy-900 font-extrabold text-sm">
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
    <section class="py-20 bg-slate-50/80">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="space-y-3 max-w-2xl">
            <span class="inline-block rounded-full bg-gold-50 border border-gold-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-700">
              Faculty &amp; Campus
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900">
              Guidance Led by Experience &amp; Purpose
            </h2>
          </div>
          <a
            routerLink="/gallery"
            class="self-start md:self-auto rounded-lg border border-navy-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50"
          >
            View Campus Gallery &rarr;
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div class="lg:col-span-5">
            <app-faculty-card [member]="directorFaculty" />
          </div>
          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div class="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
              <img src="/images/classroom.jpg" alt="De Novo IAS Classroom" class="h-52 w-full object-cover" />
              <div class="p-5 flex-1">
                <span class="text-[11px] font-bold uppercase tracking-wider text-gold-700">Old Rajender Nagar</span>
                <h3 class="font-bold text-navy-900 mt-1">Focused Lecture Classroom</h3>
                <p class="text-xs text-slate-600 mt-1">Small-batch setting built for concept clarity and interactive PYQ discussions.</p>
              </div>
            </div>
            <div class="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
              <img src="/images/mentorship-room.jpg" alt="1-to-1 Mentorship Room" class="h-52 w-full object-cover" />
              <div class="p-5 flex-1">
                <span class="text-[11px] font-bold uppercase tracking-wider text-gold-700">Personalised Guidance</span>
                <h3 class="font-bold text-navy-900 mt-1">1-to-1 Mentorship Cabin</h3>
                <p class="text-xs text-slate-600 mt-1">Dedicated space for individual answer evaluation, strategy review, and doubt clearing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. Testimonials -->
    <section class="py-20 bg-white">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <span class="inline-block rounded-full bg-gold-50 border border-gold-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-700">
            Aspirant Voices
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900">
            Student Perspectives &amp; Feedback
          </h2>
        </div>
        <app-testimonial-carousel [testimonials]="testimonials()" />
      </div>
    </section>

    <!-- 8. FAQ Section -->
    <section class="py-20 bg-slate-50/80">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <span class="inline-block rounded-full bg-gold-50 border border-gold-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-700">
            Admissions &amp; Pedagogy
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-navy-900">
            Frequently Asked Questions
          </h2>
        </div>
        <app-faq-accordion />
      </div>
    </section>

    <!-- 9. Contact Preview -->
    <section class="py-20 bg-white">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-3xl border border-slate-200 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white p-8 sm:p-12 shadow-xl">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div class="lg:col-span-5 space-y-6">
              <span class="inline-flex items-center rounded-full bg-gold-500/20 border border-gold-400/30 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-300">
                Counseling &amp; Admissions
              </span>
              <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {{ info.slogan }}
              </h2>
              <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
                Visit our Old Rajender Nagar centre or request a 1-on-1 counseling session to plan your Target 2028, GS Mains, or History Optional journey.
              </p>
              <div class="space-y-2.5 text-sm text-slate-200">
                <p><strong class="text-gold-300">Office No:</strong> {{ info.phoneDisplay }}</p>
                <p><strong class="text-gold-300">Email:</strong> {{ info.email }}</p>
                <p><strong class="text-gold-300">Address:</strong> {{ info.address }}</p>
              </div>
            </div>
            <div class="lg:col-span-7 rounded-2xl bg-white p-6 sm:p-8 text-navy-900 shadow-lg">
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
