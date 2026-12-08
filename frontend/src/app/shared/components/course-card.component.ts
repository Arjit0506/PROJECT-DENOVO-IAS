import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course } from '../../core/models/academy.models';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './course-card.component.css',
  template: `
    <article class="fee-card" [class.featured]="course._id === 'course-target-2028-history'" tabindex="0">
      <div class="fee-top-rule" aria-hidden="true"></div>
      <div class="fee-card-main">
        <div class="fee-pills"><span class="fee-category">{{ course.category || 'UPSC CSE' }}</span><span class="fee-duration">{{ course.duration }}</span></div>
        <h3 class="fee-card-title">{{ course.title }}</h3>
        <p class="fee-card-description">{{ course.description }}</p>
        @if (course.highlights?.length) {
          <ul class="fee-highlights">
            @for (item of course.highlights?.slice(0, 4); track item) {
              <li><span aria-hidden="true">✓</span>{{ item }}</li>
            }
          </ul>
        }
      </div>
      <footer class="fee-card-footer">
        <div><span class="fee-mode">{{ course.mode || 'Offline + Online' }}</span><strong class="fee-price">{{ course.fee }}</strong></div>
        <a routerLink="/contact" class="fee-enquire">Enquire <span aria-hidden="true">→</span></a>
      </footer>
      <div class="fee-popup" role="tooltip">
        <span class="popup-label">PROGRAMME DETAILS</span>
        <strong>{{ course.title }}</strong>
        <p>{{ course.mode }} · {{ course.duration }}</p>
        @if (course.highlights?.length) { <span class="popup-focus">{{ course.highlights?.[0] }}</span> }
      </div>
    </article>
  `,
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
}
