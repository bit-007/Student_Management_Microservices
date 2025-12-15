package com.example.enrollment_service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class EnrollmentService {
    
    @Autowired
    private EnrollmentRepository enrollmentRepository;
    
    @Autowired
    private RestTemplate restTemplate;
    
    @Value("${student.service.url}")
    private String studentServiceUrl;
    
    @Value("${course.service.url}")
    private String courseServiceUrl;
    
    public Enrollment createEnrollment(Long studentId, Long courseId) {
        // Verify student exists
        String studentUrl = studentServiceUrl + "/" + studentId;
        Object student = restTemplate.getForObject(studentUrl, Object.class);
        
        if (student == null) {
            throw new RuntimeException("Student not found with id: " + studentId);
        }
        
        // Verify course exists
        String courseUrl = courseServiceUrl + "/" + courseId;
        Object course = restTemplate.getForObject(courseUrl, Object.class);
        
        if (course == null) {
            throw new RuntimeException("Course not found with id: " + courseId);
        }
        
        // Create enrollment
        Enrollment enrollment = new Enrollment(studentId, courseId);
        return enrollmentRepository.save(enrollment);
    }
}