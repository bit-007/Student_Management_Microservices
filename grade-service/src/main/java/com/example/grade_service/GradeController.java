package com.example.grade_service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/grades")
public class GradeController {
    
    @Autowired
    private GradeRepository gradeRepository;
    
    @Autowired
    private GradeService gradeService;
    
    @GetMapping
    public List<Grade> getAllGrades() {
        return gradeRepository.findAll();
    }
    
    @GetMapping("/{id}")
    public Grade getGradeById(@PathVariable Long id) {
        return gradeRepository.findById(id).orElse(null);
    }
    
    @PostMapping
    public Grade addGrade(@RequestBody GradeRequest request) {
        return gradeService.addGrade(
            request.getStudentId(), 
            request.getCourseId(), 
            request.getGrade(), 
            request.getSemester()
        );
    }
    @PutMapping("/{id}")
    public Grade updateGrade(@PathVariable Long id, @RequestBody GradeRequest request) {
        Grade grade = gradeRepository.findById(id).orElse(null);
        if (grade != null) {
            grade.setStudentId(request.getStudentId());
            grade.setCourseId(request.getCourseId());
            grade.setGrade(request.getGrade());
            grade.setSemester(request.getSemester());
            return gradeRepository.save(grade);
        }
        return null;
    }
    
    @DeleteMapping("/{id}")
    public void deleteGrade(@PathVariable Long id) {
        gradeRepository.deleteById(id);
    }
}

// Request DTO
class GradeRequest {
    private Long studentId;
    private Long courseId;
    private String grade;
    private String semester;
    
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    
    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }
    
    public String getSemester() { return semester; }
    public void setSemester(String semester) { this.semester = semester; }
}