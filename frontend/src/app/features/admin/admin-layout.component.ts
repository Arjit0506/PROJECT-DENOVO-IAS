import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  DashboardNavItem,
  DashboardShellComponent,
} from '../../shared/components/dashboard-shell.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, DashboardShellComponent],
  template: `
    <app-dashboard-shell portalTitle="Admin Console" [navItems]="navItems">
      <router-outlet />
    </app-dashboard-shell>
  `,
})
export class AdminLayoutComponent {
  readonly navItems: DashboardNavItem[] = [
    { path: '/admin/dashboard', label: 'Overview & Analytics' },
    { path: '/admin/students', label: 'Student Management' },
    { path: '/admin/courses', label: 'Course Management' },
    { path: '/admin/materials', label: 'Study Materials' },
    { path: '/admin/gallery', label: 'Gallery Management' },
    { path: '/admin/testimonials', label: 'Testimonials' },
    { path: '/admin/queries', label: 'Contact Queries' },
  ];
}
