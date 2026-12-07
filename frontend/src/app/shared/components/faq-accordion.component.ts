import { Component, signal } from '@angular/core';
import { FAQ_ITEMS } from '../../core/data/seed-data';

@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  template: `
    <div class="space-y-3 max-w-3xl mx-auto">
      @for (item of items; track item.question; let i = $index) {
        <div
          class="rounded-xl border bg-white px-5 shadow-sm transition-all"
          [class]="openIndex() === i ? 'border-gold-400/70 shadow-md' : 'border-slate-200/90'"
        >
          <button
            type="button"
            (click)="toggle(i)"
            class="flex w-full items-center justify-between py-4 text-left text-base font-semibold text-navy-900 hover:text-navy-600"
          >
            <span>{{ item.question }}</span>
            <span
              class="ml-4 text-gold-600 text-lg transition-transform duration-200"
              [class.rotate-180]="openIndex() === i"
            >
              &#9662;
            </span>
          </button>
          @if (openIndex() === i) {
            <div class="pb-4 text-sm text-slate-600 leading-relaxed">
              {{ item.answer }}
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class FaqAccordionComponent {
  readonly items = FAQ_ITEMS;
  readonly openIndex = signal<number | null>(0);

  toggle(i: number) {
    this.openIndex.update((curr) => (curr === i ? null : i));
  }
}
