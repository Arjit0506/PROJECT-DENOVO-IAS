package com.denovaias.academy.service;

import com.denovaias.academy.entity.*;
import com.denovaias.academy.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;

@Service
public class SeedService {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final StudyMaterialRepository materialRepository;
    private final TestimonialRepository testimonialRepository;
    private final GalleryRepository galleryRepository;
    private final SuccessStoryRepository storyRepository;
    private final PasswordEncoder passwordEncoder;

    private final String adminEmail;
    private final String adminPassword;
    private final String studentEmail;
    private final String studentPassword;

    public SeedService(
        UserRepository userRepository,
        CourseRepository courseRepository,
        StudyMaterialRepository materialRepository,
        TestimonialRepository testimonialRepository,
        GalleryRepository galleryRepository,
        SuccessStoryRepository storyRepository,
        PasswordEncoder passwordEncoder,
        @Value("${app.seed.admin-email}") String adminEmail,
        @Value("${app.seed.admin-password}") String adminPassword,
        @Value("${app.seed.student-email}") String studentEmail,
        @Value("${app.seed.student-password}") String studentPassword
    ) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.materialRepository = materialRepository;
        this.testimonialRepository = testimonialRepository;
        this.galleryRepository = galleryRepository;
        this.storyRepository = storyRepository;
        this.passwordEncoder = passwordEncoder;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
        this.studentEmail = studentEmail;
        this.studentPassword = studentPassword;
    }

    @Transactional
    public Map<String, Long> seedDatabase() {
        List<Course> courses = courseRepository.findAllByOrderByFeaturedDescCreatedAtAsc();
        if (courses.isEmpty()) {
            Course targetGs = new Course();
            targetGs.setTitle("TARGET 2028 — GS + ESSAY");
            targetGs.setDescription("Mains-cum-Prelims Integrated Programme designed for 2028 aspirants with comprehensive coverage of General Studies, Essay, CSAT practice, PYQ-based learning, and personalised mentorship.");
            targetGs.setDuration("20 Months (Sept/Oct 2026 – Apr/May 2028)");
            targetGs.setCategory("Mains-cum-Prelims Integrated");
            targetGs.setMode("Offline (ORN) + Live Online");
            targetGs.setFee("₹1,00,000");
            targetGs.setFeatured(true);
            targetGs.setHighlights(List.of(
                "Mains-cum-Prelims Approach",
                "Comprehensive Coverage of GS & Essay",
                "PYQ-Based Learning & Answer Writing Evaluation",
                "Regular Tests, Discussions & CSAT Practice Included"
            ));

            Course targetHistory = new Course();
            targetHistory.setTitle("TARGET 2028 — GS + ESSAY + HISTORY OPTIONAL");
            targetHistory.setDescription("Complete 20-month Integrated Programme combining General Studies, Essay, and History Optional under Director Liyakat Ali Ansari (24+ years History Optional teaching legacy).");
            targetHistory.setDuration("20 Months (Sept/Oct 2026 – Apr/May 2028)");
            targetHistory.setCategory("GS + History Optional Integrated");
            targetHistory.setMode("Offline (ORN) + Live Online");
            targetHistory.setFee("₹1,30,000");
            targetHistory.setFeatured(true);
            targetHistory.setHighlights(List.of(
                "Mains-cum-Prelims Integrated Approach",
                "Comprehensive Coverage of GS, Essay & History Optional",
                "PYQ-Based Learning & Answer Writing Practice",
                "Regular Tests, Discussions & Personalised Mentorship"
            ));

            Course gsMains = new Course();
            gsMains.setTitle("GS MAINS 2027 — Answer Writing & Mentorship");
            gsMains.setDescription("Intensive 6-month Mains-focused programme dedicated to daily answer writing practice, structured evaluation, PYQ discussions, subject-wise tests, and personal guidance.");
            gsMains.setDuration("6 Months (Sept/Oct 2026 – Feb/Mar 2027)");
            gsMains.setCategory("Mains Answer Writing");
            gsMains.setMode("Offline + Online Mentorship");
            gsMains.setFee("₹20,000");
            gsMains.setFeatured(true);
            gsMains.setHighlights(List.of(
                "Mains-Focused Approach",
                "Answer Writing Practice & Detailed Evaluation",
                "PYQ Discussion & Subject-Wise Tests",
                "Continuous Mentorship & Feedback"
            ));

            Course historyOpt = new Course();
            historyOpt.setTitle("HISTORY OPTIONAL 2027 — Test Series & Mentorship");
            historyOpt.setDescription("Comprehensive 6-month History Optional coverage, PYQ-based sectional & full-length tests, historiography refinement, and one-to-one answer evaluation by Liyakat Ali Ansari.");
            historyOpt.setDuration("6 Months (Sept/Oct 2026 – Feb/Mar 2027)");
            historyOpt.setCategory("Optional Test-Series & Mentorship");
            historyOpt.setMode("Offline (ORN) + Online");
            historyOpt.setFee("₹35,000");
            historyOpt.setFeatured(true);
            historyOpt.setHighlights(List.of(
                "Comprehensive Coverage of History Optional",
                "PYQ-Based Tests & Historiography Depth",
                "Answer Writing Practice & Evaluation",
                "Direct Mentorship with 24+ Yr Veteran Faculty"
            ));

            Course weekend = new Course();
            weekend.setTitle("WEEKEND 1-TO-1 MENTORSHIP");
            weekend.setDescription("Flexible personalised mentorship designed for working professionals and repeaters needing strategy planning, answer writing feedback, and focused doubt resolution.");
            weekend.setDuration("Flexible Duration (As Per Need)");
            weekend.setCategory("1-to-1 Personalised Mentorship");
            weekend.setMode("Weekend Cabin / Online 1-to-1");
            weekend.setFee("₹50,000 (GS + Essay) | ₹75,000 (With History Optional)");
            weekend.setFeatured(true);
            weekend.setHighlights(List.of(
                "Personalised One-to-One Guidance",
                "Dedicated Answer Writing Feedback",
                "Customized Study Strategy & Planning",
                "Focused Doubt Discussion Sessions"
            ));

            courses = courseRepository.saveAll(List.of(targetGs, targetHistory, gsMains, historyOpt, weekend));
        }

        if (materialRepository.count() == 0 && !courses.isEmpty()) {
            StudyMaterial m1 = new StudyMaterial();
            m1.setTitle("Mains-cum-Prelims Integrated Syllabus & PYQ Tracker (2026–2028)");
            m1.setPdfUrl("https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf");
            m1.setCourse(courses.get(0));
            m1.setSubject("General Studies & Essay");
            m1.setDescription("Master PYQ mapping and weekly answer-writing framework for Target 2028.");

            StudyMaterial m2 = new StudyMaterial();
            m2.setTitle("History Optional — Historiography & Map Practice Compendium");
            m2.setPdfUrl("https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf");
            m2.setCourse(courses.size() > 3 ? courses.get(3) : courses.get(0));
            m2.setSubject("History Optional");
            m2.setDescription("Curated notes on Ancient, Medieval, Modern & World History by Liyakat Ali Ansari.");

            StudyMaterial m3 = new StudyMaterial();
            m3.setTitle("GS Mains 2027 Answer Writing Structure & Evaluation Guide");
            m3.setPdfUrl("https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf");
            m3.setCourse(courses.size() > 2 ? courses.get(2) : courses.get(0));
            m3.setSubject("GS Mains");
            m3.setDescription("Introduction-body-conclusion frameworks and PYQ-based practice drills.");

            materialRepository.saveAll(List.of(m1, m2, m3));
        }

        if (testimonialRepository.count() == 0) {
            testimonialRepository.saveAll(List.of(
                createTestimonial("De Novo IAS Aspirant Cohort", "Target 2028 Integrated Batch", "GS + Essay + History Optional", 5,
                    "Liyakat Ali Ansari sir's Mains-cum-Prelims approach builds conceptual clarity right from day one while keeping PYQ analysis at the center of preparation."),
                createTestimonial("History Optional Test-Series Scholar", "History Optional 2027", "History Optional Programme", 5,
                    "With 24+ years of History Optional teaching experience, sir transforms vast historical themes into structured, high-scoring Mains answers."),
                createTestimonial("Working Professional Aspirant", "Weekend Mentorship Batch", "Weekend 1-to-1 Mentorship", 5,
                    "The flexible weekend 1-to-1 mentorship sessions in Old Rajinder Nagar helped me stay disciplined with daily targets and structured answer evaluation.")
            ));
        }

        if (galleryRepository.count() == 0) {
            galleryRepository.saveAll(List.of(
                createGallery("De Novo IAS Flagship Classroom — Old Rajender Nagar", "Institute Photos", "Interactive small-batch lecture hall designed for focused Mains-cum-Prelims learning and discussions.", "/images/classroom.jpg"),
                createGallery("Director's Office & Academic Counseling Desk", "Institute Photos", "77, FF, Old Rajender Nagar Market — one-on-one counseling and mentorship cabin.", "/images/director-cabin.jpg"),
                createGallery("1-to-1 Mentorship & Answer Evaluation Room", "Workshops", "Personalised strategy planning, copy evaluation feedback, and doubt resolution space.", "/images/mentorship-room.jpg"),
                createGallery("De Novo IAS Official Programmes Banner", "Events", "Dream | Prepare | Serve — UPSC Civil Services Examination programmes overview.", "/images/banner.jpg"),
                createGallery("Fee Structure & Batch Roadmap 2026–2028", "Seminars", "Complete breakdown of Target 2028, GS Mains 2027, History Optional 2027, and Weekend Mentorship.", "/images/fee-structure.jpg")
            ));
        }

        if (storyRepository.count() == 0) {
            storyRepository.saveAll(List.of(
                createStory("24+ Years of History Optional Mentorship", "Mains-cum-Prelims Novel Approach", "2026–2028", "History Optional & General Studies",
                    "Under Director Liyakat Ali Ansari (AMU Alumnus), hundreds of Civil Services aspirants have mastered analytical answer writing, PYQ-centric revision, and ethical administrative thinking.",
                    "/images/director.jpg"),
                createStory("Old Rajender Nagar Flagship Centre", "1-to-1 Personalised Guidance", "2026", "GS + Essay + History Optional",
                    "Small-batch interactive classrooms and dedicated one-to-one mentorship cabins at 77, FF, Old Rajender Nagar Market ensure every aspirant receives direct mentor attention.",
                    "/images/director-cabin.jpg")
            ));
        }

        if (!userRepository.existsByEmailIgnoreCase(adminEmail)) {
            User admin = new User();
            admin.setName("Liyakat Ali Ansari (Director)");
            admin.setEmail(adminEmail.toLowerCase());
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole(Role.ADMIN);
            admin.setPhone("+91 8077874283");
            admin.setBio("Director & Lead History Optional Faculty — De Novo IAS, Old Rajender Nagar");
            userRepository.save(admin);
        }

        if (!userRepository.existsByEmailIgnoreCase(studentEmail)) {
            User student = new User();
            student.setName("Anirudh Deshmukh");
            student.setEmail(studentEmail.toLowerCase());
            student.setPassword(passwordEncoder.encode(studentPassword));
            student.setRole(Role.STUDENT);
            student.setPhone("+91 98765 43210");
            student.setTargetYear("2028");
            student.setBio("Target 2028 — GS + Essay + History Optional");
            student.setEnrolledCourses(new LinkedHashSet<>(courses.stream().limit(2).toList()));
            userRepository.save(student);
        }

        return Map.of(
            "courses", courseRepository.count(),
            "materials", materialRepository.count(),
            "testimonials", testimonialRepository.count(),
            "gallery", galleryRepository.count(),
            "stories", storyRepository.count(),
            "users", userRepository.count()
        );
    }

    private Testimonial createTestimonial(String name, String rank, String course, int rating, String message) {
        Testimonial t = new Testimonial();
        t.setStudentName(name);
        t.setRank(rank);
        t.setCourse(course);
        t.setRating(rating);
        t.setMessage(message);
        return t;
    }

    private GalleryItem createGallery(String title, String category, String caption, String imageUrl) {
        GalleryItem g = new GalleryItem();
        g.setTitle(title);
        g.setCategory(category);
        g.setCaption(caption);
        g.setImageUrl(imageUrl);
        return g;
    }

    private SuccessStory createStory(String name, String rank, String year, String optional, String description, String imageUrl) {
        SuccessStory s = new SuccessStory();
        s.setStudentName(name);
        s.setRank(rank);
        s.setYear(year);
        s.setOptionalSubject(optional);
        s.setDescription(description);
        s.setImageUrl(imageUrl);
        return s;
    }
}
