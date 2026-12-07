import {
  Course,
  FacultyMember,
  GalleryItem,
  NoticeItem,
  SuccessStory,
  Testimonial,
} from '../models/academy.models';

export const INSTITUTE_INFO = {
  name: 'De Novo IAS',
  tagline: 'DREAM | PREPARE | SERVE',
  slogan: 'Prepare Today. Lead Tomorrow.',
  pillars: ['UPSC', 'CIVIL SERVICES', 'NOVEL APPROACH', 'ETHICAL FOUNDATION'],
  address: '77, FF, Old Rajender Nagar Market, New Delhi - 110060',
  phoneDisplay: '+91 8077874283',
  phoneRaw: '+918077874283',
  email: 'denovoias@gmail.com',
  coordinates: {
    dms: `28°38'26.4"N 77°11'04.8"E`,
    lat: 28.640667,
    lng: 77.184667,
  },
  director: {
    name: 'Liyakat Ali Ansari',
    title: 'Director & Lead Faculty (History Optional & GS Mains-cum-Prelims)',
    experience: '24+ Years of Teaching Experience',
    qualifications: 'B.A. & M.A. in History — Aligarh Muslim University (AMU)',
    photoUrl: '/images/director.jpg',
    shortQuote:
      'Success is not determined by where you begin, but by your dedication, determination, and willingness to improve.',
    messageParagraphs: [
      'It gives me immense pleasure to welcome all aspiring candidates to De Novo IAS. Choosing the path of Civil Services is not merely a career decision; it is a commitment to serving society, upholding constitutional values, and contributing to nation-building.',
      'I firmly believe that every student has the potential to succeed with the right guidance, quality education, dedicated mentorship, and a focused approach. With proper direction, determination, and consistent efforts, even an average student can achieve extraordinary results.',
      'I am Liyakat Ali Ansari, an alumnus of Aligarh Muslim University (AMU), where I completed my Graduation and Post-Graduation in History. With over 24 years of teaching experience of History Optional for the Civil Services Examination, I have dedicated my career to providing result-oriented mentorship and guiding Civil Services aspirants towards success.',
      'My teaching philosophy is founded on a novel Mains-cum-Prelims Approach, integrating both stages of the UPSC examination from the very beginning. This methodology emphasises conceptual clarity, analytical thinking, current affairs, regular practice tests and assessment, and effective answer-writing skills.',
      'At De Novo IAS, our endeavour goes beyond preparing students for an examination. We strive to nurture competent, confident, and ethically responsible future administrators through individual mentorship, academic discipline, continuous evaluation, and result-oriented guidance.',
      'I encourage every aspirant to remain focused, disciplined, and persistent. Remember, success is not determined by where you begin, but by your dedication, determination, and willingness to improve.',
      'Our mission is to establish De Novo IAS as a Centre of Excellence in Civil Services Preparation, where quality teaching, innovative methodologies, and personalised mentorship transform aspirations into achievements.',
      'Let us work together not merely to create successful candidates but to nurture responsible civil servants committed to public service and nation-building.',
    ],
  },
};

export const WHY_CHOOSE_PILLARS = [
  {
    title: 'Mains-Centric Preparation',
    description: 'Focused on Concept, Answer Writing & Application from day one through our novel Mains-cum-Prelims approach.',
    badge: 'Core Pedagogy',
  },
  {
    title: 'Answer Writing & Evaluation',
    description: 'Regular Practice, Feedback & Improvement with structured review to sharpen analytical articulation.',
    badge: 'Daily Practice',
  },
  {
    title: 'PYQ-Based Learning',
    description: "Previous Years' Questions placed at the core of preparation to decode UPSC trends and examiner expectations.",
    badge: 'Trend Mastery',
  },
  {
    title: 'Personalised Mentorship',
    description: 'One-to-One Guidance for Strategy & Continuous Support tailored to every aspirant’s strengths and timeline.',
    badge: '1-to-1 Support',
  },
  {
    title: 'Tests & Evaluation',
    description: 'Comprehensive Tests, Analysis & Performance Tracking across Prelims, CSAT, GS Mains, and History Optional.',
    badge: 'Performance',
  },
  {
    title: 'Disciplined & Ethical Approach',
    description: 'Building Responsible Officers with Strong Values, constitutional commitment, and administrative integrity.',
    badge: 'Values First',
  },
];

export const ENROLMENT_STEPS = [
  { step: '01', title: 'Visit Our Centre / Website', detail: '77, FF, Old Rajender Nagar Market, New Delhi or enquire online.' },
  { step: '02', title: 'Counseling & Assessment', detail: 'One-to-one orientation with Director Liyakat Ali Ansari & mentorship cell.' },
  { step: '03', title: 'Choose Programme & Enrol', detail: 'Select Target 2028, GS Mains 2027, History Optional 2027, or 1-to-1 Mentorship.' },
  { step: '04', title: 'Begin Your Journey With Us', detail: 'Access classroom lectures, answer evaluation, and digital study portal.' },
];

export const DEFAULT_COURSES: Course[] = [
  {
    _id: 'course-target-2028-gs',
    title: 'TARGET 2028 — GS + ESSAY',
    description:
      'Mains-cum-Prelims Integrated Programme designed for 2028 aspirants with comprehensive coverage of General Studies, Essay, CSAT practice, PYQ-based learning, and personalised mentorship.',
    duration: '20 Months (Sept/Oct 2026 – Apr/May 2028)',
    category: 'Mains-cum-Prelims Integrated',
    mode: 'Offline (ORN) + Live Online',
    fee: '₹1,00,000',
    featured: true,
    highlights: [
      'Mains-cum-Prelims Approach',
      'Comprehensive Coverage of GS & Essay',
      'PYQ-Based Learning & Answer Writing Evaluation',
      'Regular Tests, Discussions & CSAT Practice Included',
    ],
  },
  {
    _id: 'course-target-2028-history',
    title: 'TARGET 2028 — GS + ESSAY + HISTORY OPTIONAL',
    description:
      'Complete 20-month Integrated Programme combining General Studies, Essay, and History Optional under Director Liyakat Ali Ansari (24+ years History Optional teaching legacy).',
    duration: '20 Months (Sept/Oct 2026 – Apr/May 2028)',
    category: 'GS + History Optional Integrated',
    mode: 'Offline (ORN) + Live Online',
    fee: '₹1,30,000',
    featured: true,
    highlights: [
      'Mains-cum-Prelims Integrated Approach',
      'Comprehensive Coverage of GS, Essay & History Optional',
      'PYQ-Based Learning & Answer Writing Practice',
      'Regular Tests, Discussions & Personalised Mentorship',
    ],
  },
  {
    _id: 'course-gs-mains-2027',
    title: 'GS MAINS 2027 — Answer Writing & Mentorship',
    description:
      'Intensive 6-month Mains-focused programme dedicated to daily answer writing practice, structured evaluation, PYQ discussions, subject-wise tests, and personal guidance.',
    duration: '6 Months (Sept/Oct 2026 – Feb/Mar 2027)',
    category: 'Mains Answer Writing',
    mode: 'Offline + Online Mentorship',
    fee: '₹20,000',
    featured: true,
    highlights: [
      'Mains-Focused Approach',
      'Answer Writing Practice & Detailed Evaluation',
      'PYQ Discussion & Subject-Wise Tests',
      'Continuous Mentorship & Feedback',
    ],
  },
  {
    _id: 'course-history-optional-2027',
    title: 'HISTORY OPTIONAL 2027 — Test Series & Mentorship',
    description:
      'Comprehensive 6-month History Optional coverage, PYQ-based sectional & full-length tests, historiography refinement, and one-to-one answer evaluation by Liyakat Ali Ansari.',
    duration: '6 Months (Sept/Oct 2026 – Feb/Mar 2027)',
    category: 'Optional Test-Series & Mentorship',
    mode: 'Offline (ORN) + Online',
    fee: '₹35,000',
    featured: true,
    highlights: [
      'Comprehensive Coverage of History Optional',
      'PYQ-Based Tests & Historiography Depth',
      'Answer Writing Practice & Evaluation',
      'Direct Mentorship with 24+ Yr Veteran Faculty',
    ],
  },
  {
    _id: 'course-weekend-mentorship',
    title: 'WEEKEND 1-TO-1 MENTORSHIP',
    description:
      'Flexible personalised mentorship designed for working professionals and repeaters needing strategy planning, answer writing feedback, and focused doubt resolution.',
    duration: 'Flexible Duration (As Per Need)',
    category: '1-to-1 Personalised Mentorship',
    mode: 'Weekend Cabin / Online 1-to-1',
    fee: '₹50,000 (GS + Essay) | ₹75,000 (With History Optional)',
    featured: true,
    highlights: [
      'Personalised One-to-One Guidance',
      'Dedicated Answer Writing Feedback',
      'Customized Study Strategy & Planning',
      'Focused Doubt Discussion Sessions',
    ],
  },
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'fac-director',
    name: 'Liyakat Ali Ansari',
    designation: 'Director & Lead Faculty — History Optional & GS Mains-cum-Prelims',
    subject: 'History Optional & GS Mains',
    experience: '24+ Years Teaching Experience',
    qualifications: 'B.A. & M.A. (History) — Aligarh Muslim University (AMU)',
    bio: 'Founder & Director of De Novo IAS. Pioneer of the Mains-cum-Prelims novel approach with over 24 years of mentoring Civil Services aspirants in History Optional, conceptual clarity, and answer writing.',
    imageUrl: '/images/director.jpg',
  },
];

export const MENTORSHIP_CELLS = [
  {
    title: 'GS Mains Answer Writing & Evaluation Cell',
    lead: 'Supervised by Director Liyakat Ali Ansari',
    focus: 'Daily & Weekly GS Papers I–IV + Essay Evaluation',
    description:
      'Structured evaluation cell focusing on concept application, analytical depth, PYQ alignment, and presentation precision.',
  },
  {
    title: 'History Optional Enrichment Desk',
    lead: '24+ Years Legacy Curriculum',
    focus: 'Ancient, Medieval, Modern India & World History',
    description:
      'Specialized test-series, map work, historiography notes, and one-to-one feedback tailored for high-scoring History Optional marks.',
  },
  {
    title: 'Weekend 1-to-1 Mentorship & CSAT Cell',
    lead: 'Personalised Strategy & Doubt Resolution',
    focus: 'Study Roadmaps, Prelims & CSAT Practice',
    description:
      'Dedicated weekend slots at our Old Rajender Nagar cabin and online for working professionals and full-time aspirants.',
  },
];

export const DEFAULT_SUCCESS_STORIES: SuccessStory[] = [
  {
    _id: 'story-1',
    studentName: '24+ Years of History Optional Mentorship',
    rank: 'Mains-cum-Prelims Novel Approach',
    year: '2026–2028',
    optionalSubject: 'History Optional & General Studies',
    description:
      'Under Director Liyakat Ali Ansari (AMU Alumnus), hundreds of Civil Services aspirants have mastered analytical answer writing, PYQ-centric revision, and ethical administrative thinking.',
    imageUrl: '/images/director.jpg',
  },
  {
    _id: 'story-2',
    studentName: 'Old Rajender Nagar Flagship Centre',
    rank: '1-to-1 Personalised Guidance',
    year: '2026',
    optionalSubject: 'GS + Essay + History Optional',
    description:
      'Small-batch interactive classrooms and dedicated one-to-one mentorship cabins at 77, FF, Old Rajender Nagar Market ensure every aspirant receives direct mentor attention.',
    imageUrl: '/images/director-cabin.jpg',
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    _id: 'test-1',
    studentName: 'De Novo IAS Aspirant Cohort',
    rank: 'Target 2028 Integrated Batch',
    course: 'GS + Essay + History Optional',
    rating: 5,
    message:
      "Liyakat Ali Ansari sir's Mains-cum-Prelims approach builds conceptual clarity right from day one while keeping PYQ analysis at the center of preparation.",
  },
  {
    _id: 'test-2',
    studentName: 'History Optional Test-Series Scholar',
    rank: 'History Optional 2027',
    course: 'History Optional Programme',
    rating: 5,
    message:
      'With 24+ years of History Optional teaching experience, sir transforms vast historical themes into structured, high-scoring Mains answers.',
  },
  {
    _id: 'test-3',
    studentName: 'Working Professional Aspirant',
    rank: 'Weekend Mentorship Batch',
    course: 'Weekend 1-to-1 Mentorship',
    rating: 5,
    message:
      'The flexible weekend 1-to-1 mentorship sessions in Old Rajinder Nagar helped me stay disciplined with daily targets and structured answer evaluation.',
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    _id: 'gal-1',
    title: 'De Novo IAS Flagship Classroom — Old Rajender Nagar',
    category: 'Institute Photos',
    caption: 'Interactive small-batch lecture hall designed for focused Mains-cum-Prelims learning and discussions.',
    imageUrl: '/images/classroom.jpg',
  },
  {
    _id: 'gal-2',
    title: "Director's Office & Academic Counseling Desk",
    category: 'Institute Photos',
    caption: '77, FF, Old Rajender Nagar Market — one-on-one counseling and mentorship cabin.',
    imageUrl: '/images/director-cabin.jpg',
  },
  {
    _id: 'gal-3',
    title: '1-to-1 Mentorship & Answer Evaluation Room',
    category: 'Workshops',
    caption: 'Personalised strategy planning, copy evaluation feedback, and doubt resolution space.',
    imageUrl: '/images/mentorship-room.jpg',
  },
  {
    _id: 'gal-4',
    title: 'De Nova IAS Official Programmes Banner',
    category: 'Events',
    caption: 'Dream | Prepare | Serve — UPSC Civil Services Examination programmes overview.',
    imageUrl: '/images/banner.jpg',
  },
  {
    _id: 'gal-5',
    title: 'Fee Structure & Batch Roadmap 2026–2028',
    category: 'Seminars',
    caption: 'Complete breakdown of Target 2028, GS Mains 2027, History Optional 2027, and Weekend Mentorship.',
    imageUrl: '/images/fee-structure.jpg',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is the Mains-cum-Prelims Novel Approach at De Novo IAS?',
    answer:
      'Founded by Director Liyakat Ali Ansari, our Mains-cum-Prelims approach integrates both stages of UPSC CSE from day one—focusing on conceptual clarity, PYQ-based learning, analytical thinking, and daily answer writing before layering Prelims speed and CSAT practice.',
  },
  {
    question: 'What programmes and fee options are available for 2026–2028?',
    answer:
      'We offer Target 2028 GS + Essay (20 Months, ₹1,00,000), Target 2028 GS + Essay + History Optional (20 Months, ₹1,30,000), GS Mains 2027 Answer Writing & Mentorship (6 Months, ₹20,000), History Optional 2027 Test Series & Mentorship (6 Months, ₹35,000), and Weekend 1-to-1 Mentorship (₹50,000 for GS + Essay; ₹75,000 with History Optional).',
  },
  {
    question: 'Who teaches History Optional and leads mentorship at De Novo IAS?',
    answer:
      'Director Liyakat Ali Ansari—an alumnus of Aligarh Muslim University (B.A. & M.A. History) with over 24 years of UPSC History Optional teaching experience—personally leads History Optional and 1-to-1 mentorship.',
  },
  {
    question: 'Where is the De Novo IAS centre located and how can I visit for counseling?',
    answer:
      'Our centre is located at 77, First Floor (FF), Old Rajender Nagar Market, New Delhi - 110060. You can also call or WhatsApp our office at +91 8077874283 or email denovoias@gmail.com to book a counseling slot.',
  },
  {
    question: 'How do enrolled students access PDF notes and study materials?',
    answer:
      'Register or sign in via the Student Login portal to view your enrolled programmes, important notices, and downloadable PDF study compendiums.',
  },
];

export const STUDENT_NOTICES: NoticeItem[] = [
  {
    id: 'notice-1',
    title: 'TARGET 2028 Integrated Batch Admissions Open (Sept/Oct 2026)',
    date: 'Admissions 2026–28',
    category: 'Batch',
    summary:
      'Enrollments are open for GS + Essay (₹1,00,000) and GS + Essay + History Optional (₹1,30,000) 20-month cohorts.',
  },
  {
    id: 'notice-2',
    title: 'GS Mains 2027 & History Optional 2027 Test Series Schedule',
    date: '6-Month Cohort',
    category: 'Exam',
    summary:
      'Sept/Oct 2026 to Feb/Mar 2027 answer writing and PYQ-based evaluation schedule available at the ORN desk.',
  },
  {
    id: 'notice-3',
    title: 'Weekend 1-to-1 Mentorship Slots Available',
    date: 'Flexible Slots',
    category: 'Workshop',
    summary:
      'Book your personalised strategy, doubt discussion, and answer copy feedback session at 77, FF, ORN Market.',
  },
];
