import { Component, OnInit, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SeoService } from '../../../core/services/seo.service';
import { INSTITUTE_INFO } from '../../../core/data/seed-data';
import { ContactFormComponent } from '../../../shared/components/contact-form.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ContactFormComponent],
  template: `
    <div class="pb-20">
      <section class="navy-hero-gradient text-white py-20">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span class="inline-block rounded-full bg-gold-500/20 border border-gold-400/30 px-4 py-1 text-xs font-bold uppercase tracking-widest text-gold-300">
            Admissions &amp; Counseling Desk
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight">Contact De Novo IAS</h1>
          <p class="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg">
            Visit our Old Rajender Nagar centre or reach out for programme counseling, batch timings, and mentorship appointments.
          </p>
        </div>
      </section>

      <section class="py-16 bg-slate-50/70">
        <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-5 space-y-6">
              <div class="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm space-y-6">
                <div class="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <img src="/images/logo.jpg" alt="De Novo IAS" class="h-12 w-12 rounded-xl object-contain border border-slate-200" />
                  <div>
                    <h2 class="text-xl font-extrabold text-navy-900">De Novo IAS Centre</h2>
                    <p class="text-xs font-bold uppercase tracking-widest text-gold-700">{{ info.tagline }}</p>
                  </div>
                </div>

                <div class="space-y-4 text-sm text-slate-600">
                  <div class="rounded-xl bg-navy-50/60 p-4">
                    <p class="text-xs font-bold uppercase tracking-wider text-navy-700">Address</p>
                    <p class="font-semibold text-navy-900 mt-1">{{ info.address }}</p>
                    <p class="text-xs text-slate-500 mt-1">GPS: {{ info.coordinates.dms }}</p>
                  </div>

                  <div class="rounded-xl bg-gold-50/60 border border-gold-200/70 p-4">
                    <p class="text-xs font-bold uppercase tracking-wider text-gold-800">Office Number</p>
                    <a [href]="'tel:' + info.phoneRaw" class="text-lg font-extrabold text-navy-900 hover:text-gold-700 mt-0.5 block">
                      {{ info.phoneDisplay }}
                    </a>
                  </div>

                  <div class="rounded-xl bg-slate-50 p-4">
                    <p class="text-xs font-bold uppercase tracking-wider text-navy-700">Official Email</p>
                    <a [href]="'mailto:' + info.email" class="font-bold text-navy-900 hover:text-gold-700 mt-0.5 block">
                      {{ info.email }}
                    </a>
                  </div>

                  <div class="px-1 text-xs text-slate-500 space-y-1">
                    <p><strong class="text-navy-800">Counseling Hours:</strong> Monday – Saturday (10:00 AM – 7:00 PM)</p>
                    <p><strong class="text-navy-800">Weekend 1-to-1 Mentorship:</strong> By prior appointment</p>
                  </div>
                </div>
              </div>

              <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <img src="/images/director-cabin.jpg" alt="De Novo IAS Counseling Cabin" class="h-48 w-full object-cover" />
              </div>
            </div>

            <div class="lg:col-span-7">
              <div class="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm space-y-5">
                <div>
                  <span class="inline-block rounded-full bg-gold-50 border border-gold-200 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-gold-700 mb-2">
                    Academic Enquiry
                  </span>
                  <h2 class="text-2xl font-extrabold text-navy-900">Book Counseling or Ask a Question</h2>
                  <p class="text-sm text-slate-600 mt-1">
                    Share your target attempt (2027 / 2028) and preferred programme. Our team at Old Rajender Nagar will connect with you promptly.
                  </p>
                </div>
                <app-contact-form />
              </div>
            </div>
          </div>

          <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
            <div class="px-6 py-4 bg-navy-900 text-white flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-bold uppercase tracking-wider text-gold-300">
                Exact Map Pin &bull; {{ info.address }}
              </span>
              <a
                [href]="'https://www.google.com/maps?q=' + info.coordinates.lat + ',' + info.coordinates.lng"
                target="_blank"
                rel="noreferrer"
                class="font-semibold text-gold-300 hover:text-white underline"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
            <iframe
              title="De Novo IAS — 77, FF, Old Rajender Nagar Market, New Delhi"
              [src]="mapUrl"
              class="w-full h-[400px] border-0"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ContactComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly sanitizer = inject(DomSanitizer);
  readonly info = INSTITUTE_INFO;

  readonly mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.google.com/maps?q=${INSTITUTE_INFO.coordinates.lat},${INSTITUTE_INFO.coordinates.lng}&z=17&output=embed`
  );

  ngOnInit() {
    this.seo.update(
      'Contact Us — Old Rajender Nagar, New Delhi',
      'Contact De Novo IAS at 77, FF, Old Rajender Nagar Market, New Delhi - 110060. Call +91 8077874283 or email denovoias@gmail.com.'
    );
  }
}
