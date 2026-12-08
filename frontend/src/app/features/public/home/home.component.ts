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
  styleUrl: './home.component.juice.css',
  imports: [
    RouterLink,
    CourseCardComponent,
    FacultyCardComponent,
    TestimonialCarouselComponent,
    FaqAccordionComponent,
    ContactFormComponent,
  ],
  template: `
    <!-- Dark, editorial hero inspired by the supplied homepage reference. -->
    <section class="hero hero--denovo">
      <div class="hero-copy">
        <div class="hero-badge">
          <span class="hero-live-dot" aria-hidden="true"></span>
          <span class="hero-badge-text">DREAM&nbsp; | &nbsp;PREPARE&nbsp; | &nbsp;SERVE</span>
          <span class="hero-badge-divider" aria-hidden="true">•</span>
          <span class="hero-badge-place">OLD RAJENDER NAGAR, NEW DELHI</span>
        </div>
        <h1 class="hero-headline">
          <span class="hero-line-wrap"><span class="hero-line">Shaping Future</span></span>
          <span class="hero-line-wrap"><span class="hero-line hero-line--2">Civil Servants</span></span>
        </h1>
        <p class="hero-lead">Your trusted partner in UPSC and Civil Services preparation. <strong>Prepare Today. Lead Tomorrow.</strong></p>
        <div class="hero-tags" aria-label="Our approach">
          <span class="hero-tag">UPSC</span>
          <span class="hero-tag">CIVIL SERVICES</span>
          <span class="hero-tag">NOVEL APPROACH</span>
          <span class="hero-tag">ETHICAL FOUNDATION</span>
        </div>
        <div class="demo-form-wrap hero-actions">
          <a routerLink="/courses" class="pill-btn pill-btn--dark">Explore Courses &amp; Fees <span aria-hidden="true">&#8594;</span></a>
          <a routerLink="/login" class="pill-btn pill-btn--outline">Student Login</a>
        </div>
        <div class="hero-proof"><span>✓ Novel Mains-cum-Prelims Approach</span><span>✓ 24+ Yrs History Optional Legacy</span><span>✓ 1-to-1 Personalised Mentorship</span></div>
      </div>

      <div class="hero-media hero-dossier">
        <div class="dossier-brand">
          <img src="/images/logo.jpg" [alt]="info.name + ' logo'" />
          <div><span class="dossier-kicker">OFFICIAL UPSC CENTRE</span><strong>DE NOVO <i>IAS</i></strong><small>DREAM | PREPARE | SERVE</small></div>
        </div>
        <a routerLink="/faculty" class="dossier-mentor">
          <img [src]="info.director.photoUrl" [alt]="info.director.name" />
          <span><small>DIRECTOR &amp; LEAD MENTOR</small><strong>{{ info.director.name }}</strong><em>24+ years of teaching experience · AMU alumnus</em></span>
          <span class="dossier-arrow" aria-hidden="true">↗</span>
        </a>
        <div class="dossier-stats">
          @for (stat of stats; track stat.label) {
            <div class="dossier-stat"><strong>{{ stat.value }}</strong><span>{{ stat.label }}</span></div>
          }
        </div>
        <div class="dossier-address"><span><strong>{{ info.address }}</strong><small>Office: {{ info.phoneDisplay }}</small></span><a routerLink="/contact">Visit Us <b aria-hidden="true">↗</b></a></div>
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
                class="h-80 w-full object-cover object-[center_22%]"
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
    <section class="fee-band band-paper">
      <div class="fee-container">
        <div class="fee-header">
          <div><span class="eyebrow eyebrow-blue">FEE STRUCTURE 2026–2028</span>
            <h2 class="fee-title">UPSC Programmes &amp; Batches</h2>
            <p class="fee-sub">A focused programme for each stage of your preparation. Hover a course to preview its details.</p>
          </div>
          <a routerLink="/courses" class="fee-all-link">View full fee structure <span aria-hidden="true">→</span></a>
        </div>
        <div class="fee-grid">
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
              <div class="overflow-hidden h-72">
                <img src="/images/classroom.jpg" alt="De Novo IAS Classroom" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div class="p-5 flex-1">
                <span class="text-[11px] font-bold uppercase tracking-wider text-cobalt-600">Old Rajender Nagar</span>
                <h3 class="font-extrabold text-navy-900 mt-1">Focused Lecture Classroom</h3>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">Small-batch setting built for concept clarity and interactive PYQ discussions.</p>
              </div>
            </div>
            <div class="group rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-card flex flex-col hover:border-cobalt-300 transition-colors">
              <div class="overflow-hidden h-72">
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
    <section class="faq-band">
      <div class="faq-container">
        <div class="faq-heading">
          <span class="eyebrow eyebrow-blue">ADMISSIONS &amp; PEDAGOGY</span>
          <h2>Frequently Asked Questions</h2>
          <p>Clear answers about programmes, teaching and getting started.</p>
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
