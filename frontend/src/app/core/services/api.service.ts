import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AdminOverview,
  ContactQuery,
  Course,
  GalleryItem,
  QueryStatus,
  StudyMaterial,
  SuccessStory,
  Testimonial,
  User,
} from '../models/academy.models';
import {
  DEFAULT_COURSES,
  DEFAULT_GALLERY,
  DEFAULT_SUCCESS_STORIES,
  DEFAULT_TESTIMONIALS,
} from '../data/seed-data';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  // Public content (with resilient fallback to institutional defaults)
  getCourses(useFallback = true) {
    return this.http.get<{ courses: Course[] }>(`${this.api}/courses`).pipe(
      map((res) => (res.courses?.length || !useFallback ? res.courses : DEFAULT_COURSES)),
      catchError(() => of(useFallback ? DEFAULT_COURSES : []))
    );
  }

  getSuccessStories(useFallback = true) {
    return this.http
      .get<{ stories: SuccessStory[] }>(`${this.api}/success-stories`)
      .pipe(
        map((res) => (res.stories?.length || !useFallback ? res.stories : DEFAULT_SUCCESS_STORIES)),
        catchError(() => of(useFallback ? DEFAULT_SUCCESS_STORIES : []))
      );
  }

  getTestimonials(useFallback = true) {
    return this.http
      .get<{ testimonials: Testimonial[] }>(`${this.api}/testimonials`)
      .pipe(
        map((res) =>
          res.testimonials?.length || !useFallback ? res.testimonials : DEFAULT_TESTIMONIALS
        ),
        catchError(() => of(useFallback ? DEFAULT_TESTIMONIALS : []))
      );
  }

  getGallery(useFallback = true) {
    return this.http.get<{ items: GalleryItem[] }>(`${this.api}/gallery`).pipe(
      map((res) => (res.items?.length || !useFallback ? res.items : DEFAULT_GALLERY)),
      catchError(() => of(useFallback ? DEFAULT_GALLERY : []))
    );
  }

  submitContactQuery(payload: {
    name: string;
    email: string;
    phone: string;
    message: string;
  }) {
    return this.http.post<{ message: string; query: ContactQuery }>(
      `${this.api}/contact`,
      payload
    );
  }

  // Student Portal
  getStudentDashboard() {
    return this.http.get<{ user: User; courses: Course[]; materialsCount: number }>(
      `${this.api}/student/dashboard`
    );
  }

  getStudentProfile() {
    return this.http.get<{ user: User }>(`${this.api}/student/profile`);
  }

  updateStudentProfile(payload: {
    name: string;
    phone: string;
    targetYear: string;
    bio: string;
    password?: string;
  }) {
    return this.http.patch<{ message: string; user: User }>(
      `${this.api}/student/profile`,
      payload
    );
  }

  getMaterials() {
    return this.http
      .get<{ materials: StudyMaterial[] }>(`${this.api}/materials`)
      .pipe(map((r) => r.materials));
  }

  // Admin Overview & CRUD
  getAdminOverview() {
    return this.http.get<AdminOverview>(`${this.api}/admin/overview`);
  }

  getStudents() {
    return this.http
      .get<{ students: User[] }>(`${this.api}/students`)
      .pipe(map((r) => r.students));
  }

  createStudent(payload: Partial<User> & { password: string }) {
    return this.http.post<{ student: User }>(`${this.api}/students`, payload);
  }

  updateStudent(id: string, payload: Partial<User> & { password?: string }) {
    return this.http.patch<{ student: User }>(`${this.api}/students/${id}`, payload);
  }

  deleteStudent(id: string) {
    return this.http.delete<{ message: string }>(`${this.api}/students/${id}`);
  }

  createCourse(payload: Partial<Course>) {
    return this.http.post<{ course: Course }>(`${this.api}/courses`, payload);
  }

  updateCourse(id: string, payload: Partial<Course>) {
    return this.http.patch<{ course: Course }>(`${this.api}/courses/${id}`, payload);
  }

  deleteCourse(id: string) {
    return this.http.delete<{ message: string }>(`${this.api}/courses/${id}`);
  }

  createMaterial(payload: Partial<StudyMaterial>) {
    return this.http.post<{ material: StudyMaterial }>(`${this.api}/materials`, payload);
  }

  updateMaterial(id: string, payload: Partial<StudyMaterial>) {
    return this.http.patch<{ material: StudyMaterial }>(`${this.api}/materials/${id}`, payload);
  }

  deleteMaterial(id: string) {
    return this.http.delete<{ message: string }>(`${this.api}/materials/${id}`);
  }

  createGalleryItem(payload: Partial<GalleryItem>) {
    return this.http.post<{ item: GalleryItem }>(`${this.api}/gallery`, payload);
  }

  updateGalleryItem(id: string, payload: Partial<GalleryItem>) {
    return this.http.patch<{ item: GalleryItem }>(`${this.api}/gallery/${id}`, payload);
  }

  deleteGalleryItem(id: string) {
    return this.http.delete<{ message: string }>(`${this.api}/gallery/${id}`);
  }

  createTestimonial(payload: Partial<Testimonial>) {
    return this.http.post<{ testimonial: Testimonial }>(`${this.api}/testimonials`, payload);
  }

  updateTestimonial(id: string, payload: Partial<Testimonial>) {
    return this.http.patch<{ testimonial: Testimonial }>(`${this.api}/testimonials/${id}`, payload);
  }

  deleteTestimonial(id: string) {
    return this.http.delete<{ message: string }>(`${this.api}/testimonials/${id}`);
  }

  createSuccessStory(payload: Partial<SuccessStory>) {
    return this.http.post<{ story: SuccessStory }>(`${this.api}/success-stories`, payload);
  }

  updateSuccessStory(id: string, payload: Partial<SuccessStory>) {
    return this.http.patch<{ story: SuccessStory }>(`${this.api}/success-stories/${id}`, payload);
  }

  deleteSuccessStory(id: string) {
    return this.http.delete<{ message: string }>(`${this.api}/success-stories/${id}`);
  }

  getContactQueries() {
    return this.http
      .get<{ queries: ContactQuery[] }>(`${this.api}/contact`)
      .pipe(map((r) => r.queries));
  }

  updateContactStatus(id: string, status: QueryStatus) {
    return this.http.patch<{ query: ContactQuery }>(`${this.api}/contact/${id}`, { status });
  }

  deleteContactQuery(id: string) {
    return this.http.delete<{ message: string }>(`${this.api}/contact/${id}`);
  }
}
