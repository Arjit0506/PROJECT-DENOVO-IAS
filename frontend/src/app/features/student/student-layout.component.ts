import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  DashboardNavItem,
  DashboardShellComponent,
} from '../../shared/components/dashboard-shell.component';

@Component({
  selector: 'app-student-layout',
  standalone: true,
  imports: [RouterOutlet, DashboardShellComponent],
  template: `
    <app-dashboard-shell portalTitle="Student Portal" [navItems]="navItems">
      <router-outlet />
    </app-dashboard-shell>
  `,
})
export class StudentLayoutComponent {
  readonly navItems: DashboardNavItem[] = [
    { path: '/student/dashboard', label: 'Dashboard & Courses' },
    { path: '/student/materials', label: 'Study Materials' },
    { path: '/student/profile', label: 'Profile Settings' },
  ];
}
