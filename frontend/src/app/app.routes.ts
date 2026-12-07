import { Routes } from '@angular/router';
import { adminGuard, studentGuard } from './core/guards/role.guard';
import { PublicLayoutComponent } from './shared/components/public-layout.component';
import { HomeComponent } from './features/public/home/home.component';
import { AboutComponent } from './features/public/about/about.component';
import { CoursesComponent } from './features/public/courses/courses.component';
import { FacultyComponent } from './features/public/faculty/faculty.component';
import { GalleryComponent } from './features/public/gallery/gallery.component';
import { ContactComponent } from './features/public/contact/contact.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { AccessDeniedComponent } from './features/auth/access-denied/access-denied.component';
import { StudentLayoutComponent } from './features/student/student-layout.component';
import { StudentDashboardComponent } from './features/student/student-dashboard.component';
import { StudentMaterialsComponent } from './features/student/student-materials.component';
import { StudentProfileComponent } from './features/student/student-profile.component';
import { AdminLayoutComponent } from './features/admin/admin-layout.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard.component';
import { AdminStudentsComponent } from './features/admin/admin-students.component';
import { AdminCoursesComponent } from './features/admin/admin-courses.component';
import { AdminMaterialsComponent } from './features/admin/admin-materials.component';
import { AdminGalleryComponent } from './features/admin/admin-gallery.component';
import { AdminTestimonialsComponent } from './features/admin/admin-testimonials.component';
import { AdminStoriesComponent } from './features/admin/admin-stories.component';
import { AdminQueriesComponent } from './features/admin/admin-queries.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'courses', component: CoursesComponent },
      { path: 'faculty', component: FacultyComponent },
      { path: 'gallery', component: GalleryComponent },
      { path: 'contact', component: ContactComponent },
    ],
  },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'access-denied', component: AccessDeniedComponent },
  {
    path: 'student',
    component: StudentLayoutComponent,
    canActivate: [studentGuard],
    children: [
      { path: 'dashboard', component: StudentDashboardComponent },
      { path: 'materials', component: StudentMaterialsComponent },
      { path: 'profile', component: StudentProfileComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'students', component: AdminStudentsComponent },
      { path: 'courses', component: AdminCoursesComponent },
      { path: 'materials', component: AdminMaterialsComponent },
      { path: 'gallery', component: AdminGalleryComponent },
      { path: 'testimonials', component: AdminTestimonialsComponent },
      { path: 'stories', component: AdminStoriesComponent },
      { path: 'queries', component: AdminQueriesComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '' },
];
