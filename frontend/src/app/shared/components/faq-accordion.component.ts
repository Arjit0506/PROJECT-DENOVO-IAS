import { Component, signal } from '@angular/core';
import { FAQ_ITEMS } from '../../core/data/seed-data';

@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  template: `
    <div class="space-y-3 max-w-3xl mx-auto">
      @for (item of items; track item.question; let i = $index) {
        <div
          class="rounded-2xl border bg-white px-5 sm:px-6 shadow-sm transition-all duration-200"
          [class]="openIndex() === i ? 'border-cobalt-400 ring-1 ring-cobalt-200/70 shadow-md' : 'border-slate-200/90 hover:border-slate-300'"
        >
          <button
            type="button"
            (click)="toggle(i)"
            class="flex w-full items-center justify-between py-4 text-left text-base font-bold text-navy-900 hover:text-cobalt-700 transition-colors"
          >
            <span>{{ item.question }}</span>
            <span
              class="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper-100 text-cobalt-600 text-sm transition-transform duration-200"
              [class.rotate-180]="openIndex() === i"
              [class.bg-cobalt-50]="openIndex() === i"
            >
              &#9662;
            </span>
          </button>
          @if (openIndex() === i) {
            <div class="pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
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
