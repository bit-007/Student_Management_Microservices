import React, { useState, useEffect } from 'react';

const API_GATEWAY = 'http://localhost:8080';

function Grades() {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ studentId: '', courseId: '', grade: '', semester: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const loadData = async () => {
      if (isMounted) {
        await fetchGrades();
        await fetchStudents();
        await fetchCourses();
      }
    };
    
    loadData();
    
    return () => {
      isMounted = false;
    };
  }, []);

  const fetchGrades = async () => {
    try {
      const response = await fetch(`${API_GATEWAY}/grade-service/api/grades`);
      const data = await response.json();
      setGrades(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching grades:', error);
      setGrades([]);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await fetch(`${API_GATEWAY}/student-service/api/students`);
      const data = await response.json();
      setStudents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching students:', error);
      setStudents([]);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await fetch(`${API_GATEWAY}/course-service/api/courses`);
      const data = await response.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setCourses([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update
        await fetch(`${API_GATEWAY}/grade-service/api/grades/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: parseInt(form.studentId),
            courseId: parseInt(form.courseId),
            grade: form.grade,
            semester: form.semester
          })
        });
        setEditingId(null);
      } else {
        // Create
        await fetch(`${API_GATEWAY}/grade-service/api/grades`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: parseInt(form.studentId),
            courseId: parseInt(form.courseId),
            grade: form.grade,
            semester: form.semester
          })
        });
      }
      setForm({ studentId: '', courseId: '', grade: '', semester: '' });
      fetchGrades();
    } catch (error) {
      console.error('Error saving grade:', error);
    }
  };

  const handleEdit = (grade) => {
    setForm({ 
      studentId: grade.studentId, 
      courseId: grade.courseId,
      grade: grade.grade,
      semester: grade.semester
    });
    setEditingId(grade.id);
  };

  const handleCancelEdit = () => {
    setForm({ studentId: '', courseId: '', grade: '', semester: '' });
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_GATEWAY}/grade-service/api/grades/${id}`, {
        method: 'DELETE'
      });
      fetchGrades();
    } catch (error) {
      console.error('Error deleting grade:', error);
    }
  };

  const getStudentName = (id) => {
    const student = students.find(s => s.id === id);
    return student ? student.name : `Student ${id}`;
  };

  const getCourseName = (id) => {
    const course = courses.find(c => c.id === id);
    return course ? course.courseName : `Course ${id}`;
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Grades Management</h1>
      
      <div className="grid-2">
        <div className="card">
          <h2>{editingId ? 'Edit Grade' : 'Add Grade'}</h2>
          <form onSubmit={handleSubmit}>
            <select
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              required
            >
              <option value="">Select Student</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
            <select
              value={form.courseId}
              onChange={(e) => setForm({ ...form, courseId: e.target.value })}
              required
            >
              <option value="">Select Course</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.courseName}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Grade (A, B, C, etc.)"
              value={form.grade}
              onChange={(e) => setForm({ ...form, grade: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Semester (e.g., Fall 2024)"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              required
            />
            <button type="submit">{editingId ? 'Update Grade' : 'Add Grade'}</button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit} style={{backgroundColor: '#6c757d'}}>
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card">
          <h2>All Grades ({grades.length})</h2>
          <ul className="list">
            {grades.map(grade => (
              <li key={grade.id} className="list-item">
                <div>
                  <strong>{getStudentName(grade.studentId)}</strong> - {getCourseName(grade.courseId)}
                  <br />
                  <small>Grade: {grade.grade} | {grade.semester}</small>
                </div>
                <div>
                  <button 
                    onClick={() => handleEdit(grade)}
                    style={{backgroundColor: '#28a745', marginRight: '10px'}}
                  >
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(grade.id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Grades;