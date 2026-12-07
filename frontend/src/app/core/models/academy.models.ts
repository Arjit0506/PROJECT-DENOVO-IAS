export type UserRole = 'ADMIN' | 'STUDENT';
export type GalleryCategory = 'Events' | 'Seminars' | 'Workshops' | 'Institute Photos';
export type QueryStatus = 'NEW' | 'REVIEWED' | 'RESOLVED';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  targetYear?: string;
  bio?: string;
  enrolledCourses?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  duration: string;
  category?: string;
  mode?: string;
  fee?: string;
  highlights?: string[];
  featured?: boolean;
  createdAt?: string;
}

export interface StudyMaterial {
  _id: string;
  title: string;
  pdfUrl: string;
  courseId: string;
  courseTitle?: string;
  subject?: string;
  description?: string;
  createdAt?: string;
}

export interface Testimonial {
  _id: string;
  studentName: string;
  message: string;
  rank?: string;
  course?: string;
  rating?: number;
  createdAt?: string;
}

export interface GalleryItem {
  _id: string;
  imageUrl: string;
  category: GalleryCategory;
  title?: string;
  caption?: string;
  createdAt?: string;
}

export interface SuccessStory {
  _id: string;
  studentName: string;
  rank: string;
  description: string;
  year?: string;
  optionalSubject?: string;
  imageUrl?: string;
  createdAt?: string;
}

export interface ContactQuery {
  _id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status?: QueryStatus;
  createdAt?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  subject: string;
  experience: string;
  qualifications: string;
  bio: string;
  imageUrl: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: 'Exam' | 'Batch' | 'Material' | 'Workshop';
  summary: string;
}

export interface AdminOverview {
  totalStudents: number;
  totalCourses: number;
  totalMaterials: number;
  totalQueries: number;
  totalGallery: number;
  totalTestimonials: number;
  totalStories: number;
  recentQueries: ContactQuery[];
}
