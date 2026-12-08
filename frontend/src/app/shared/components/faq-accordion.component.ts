import { Component, signal } from '@angular/core';
import { FAQ_ITEMS } from '../../core/data/seed-data';

@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  styleUrl: './faq-accordion.component.css',
  template: `
    <div class="faq-list">
      @for (item of items; track item.question; let i = $index) {
        <article class="faq-item" [class.is-open]="activeIndex() === i"
          (mouseenter)="hoverIndex.set(i)" (mouseleave)="hoverIndex.set(null)"
          (focusin)="hoverIndex.set(i)" (focusout)="onFocusOut($event)">
          <button type="button" class="faq-trigger" (click)="toggle(i)"
            [attr.aria-expanded]="activeIndex() === i" [attr.aria-controls]="'faq-answer-' + i">
            <span class="faq-question">{{ item.question }}</span>
            <span class="faq-icon" aria-hidden="true"></span>
          </button>
          <div class="faq-body-wrap" [class.is-expanded]="activeIndex() === i" [id]="'faq-answer-' + i">
            <div class="faq-body-inner"><p>{{ item.answer }}</p></div>
          </div>
        </article>
      }
    </div>
  `,
})
export class FaqAccordionComponent {
  readonly items = FAQ_ITEMS;
  readonly openIndex = signal<number | null>(0);
  readonly hoverIndex = signal<number | null>(null);
  readonly activeIndex = () => this.hoverIndex() ?? this.openIndex();

  toggle(i: number) {
    this.hoverIndex.set(null);
    this.openIndex.update((curr) => (curr === i ? null : i));
  }

  onFocusOut(event: FocusEvent) {
    if (!event.currentTarget || !(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
      this.hoverIndex.set(null);
    }
  }
}
