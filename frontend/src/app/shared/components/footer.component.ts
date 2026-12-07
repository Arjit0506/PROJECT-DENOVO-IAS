import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { INSTITUTE_INFO } from '../../core/data/seed-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-navy-900 text-slate-300 border-t border-gold-500/20">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div class="space-y-4">
            <a routerLink="/" class="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="De Novo IAS Logo"
                class="h-12 w-12 rounded-xl object-contain bg-white p-0.5 shadow-md"
              />
              <div>
                <span class="block text-lg font-extrabold text-white">
                  DE NOVO <span class="text-gold-400">IAS</span>
                </span>
                <span class="block text-[10px] font-bold uppercase tracking-[0.18em] text-gold-300/90">
                  Dream &middot; Prepare &middot; Serve
                </span>
              </div>
            </a>
            <p class="text-sm leading-relaxed text-slate-400">
              {{ info.slogan }} Shaping competent, confident, and ethically responsible future administrators through our novel Mains-cum-Prelims approach.
            </p>
          </div>

          <div>
            <h3 class="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">Institute</h3>
            <ul class="space-y-2.5 text-sm">
              <li><a routerLink="/about" class="hover:text-gold-300 transition-colors">About &amp; Director&apos;s Message</a></li>
              <li><a routerLink="/faculty" class="hover:text-gold-300 transition-colors">Director &amp; Faculty</a></li>
              <li><a routerLink="/gallery" class="hover:text-gold-300 transition-colors">Campus Gallery</a></li>
              <li><a routerLink="/contact" class="hover:text-gold-300 transition-colors">Contact &amp; Counseling</a></li>
              <li><a routerLink="/login" class="hover:text-gold-300 transition-colors">Student Portal Login</a></li>
            </ul>
          </div>

          <div>
            <h3 class="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">Programmes 2026–28</h3>
            <ul class="space-y-2.5 text-sm">
              <li><a routerLink="/courses" class="hover:text-gold-300 transition-colors">Target 2028 (GS + Essay)</a></li>
              <li><a routerLink="/courses" class="hover:text-gold-300 transition-colors">Target 2028 (+ History Optional)</a></li>
              <li><a routerLink="/courses" class="hover:text-gold-300 transition-colors">GS Mains 2027 Programme</a></li>
              <li><a routerLink="/courses" class="hover:text-gold-300 transition-colors">History Optional 2027</a></li>
              <li><a routerLink="/courses" class="hover:text-gold-300 transition-colors">Weekend 1-to-1 Mentorship</a></li>
            </ul>
          </div>

          <div>
            <h3 class="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">Centre Address</h3>
            <ul class="space-y-3 text-sm text-slate-400">
              <li class="text-slate-200 font-medium">{{ info.address }}</li>
              <li>
                Office No:
                <a [href]="'tel:' + info.phoneRaw" class="text-gold-300 hover:text-white font-semibold">
                  {{ info.phoneDisplay }}
                </a>
              </li>
              <li>
                Email:
                <a [href]="'mailto:' + info.email" class="text-gold-300 hover:text-white">
                  {{ info.email }}
                </a>
              </li>
              <li class="text-xs text-slate-500">Coordinates: {{ info.coordinates.dms }}</li>
            </ul>
          </div>
        </div>

        <div class="mt-12 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {{ currentYear }} De Novo IAS. All rights reserved.</p>
          <p>{{ info.tagline }} &bull; {{ info.slogan }}</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly info = INSTITUTE_INFO;
  readonly currentYear = new Date().getFullYear();
}
