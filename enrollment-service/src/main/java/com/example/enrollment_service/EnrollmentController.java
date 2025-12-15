package com.example.enrollment_service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {
    
    @Autowired
    private EnrollmentRepository enrollmentRepository;
    
    @Autowired
    private EnrollmentService enrollmentService;
    
    @GetMapping
    public List<Enrollment> getAllEnrollments() {
        return enrollmentRepository.findAll();
    }
    
    @GetMapping("/{id}")
    public Enrollment getEnrollmentById(@PathVariable Long id) {
        return enrollmentRepository.findById(id).orElse(null);
    }
    
    @PostMapping
    public Enrollment createEnrollment(@RequestBody EnrollmentRequest request) {
        return enrollmentService.createEnrollment(request.getStudentId(), request.getCourseId());
    }
    
    @DeleteMapping("/{id}")
    public void deleteEnrollment(@PathVariable Long id) {
        enrollmentRepository.deleteById(id);
    }
}

// Request DTO
class EnrollmentRequest {
    private Long studentId;
    private Long courseId;
    
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
}