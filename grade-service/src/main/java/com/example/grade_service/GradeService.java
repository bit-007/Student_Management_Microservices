package com.example.grade_service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class GradeService {
    
    @Autowired
    private GradeRepository gradeRepository;
    
    @Autowired
    private RestTemplate restTemplate;
    
    @Value("${enrollment.service.url}")
    private String enrollmentServiceUrl;
    
    @Value("${student.service.url}")
    private String studentServiceUrl;
    
    public Grade addGrade(Long studentId, Long courseId, String grade, String semester) {
        // Verify student exists
        String studentUrl = studentServiceUrl + "/" + studentId;
        Object student = restTemplate.getForObject(studentUrl, Object.class);
        
        if (student == null) {
            throw new RuntimeException("Student not found with id: " + studentId);
        }
        
        // Verify enrollment exists
        // For simplicity, we'll skip this check or you can enhance it
        
        // Add grade
        Grade gradeEntity = new Grade(studentId, courseId, grade, semester);
        return gradeRepository.save(gradeEntity);
    }
}