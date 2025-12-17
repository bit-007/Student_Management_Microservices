import React, { useState, useEffect } from 'react';

const API_GATEWAY = 'http://localhost:8080';

function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ studentId: '', courseId: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const loadData = async () => {
      if (isMounted) {
        await fetchEnrollments();
        await fetchStudents();
        await fetchCourses();
      }
    };
    
    loadData();
    
    return () => {
      isMounted = false;
    };
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await fetch(`${API_GATEWAY}/enrollment-service/api/enrollments`);
      const data = await response.json();
      setEnrollments(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching enrollments:', error);
      setEnrollments([]);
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
        await fetch(`${API_GATEWAY}/enrollment-service/api/enrollments/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: parseInt(form.studentId),
            courseId: parseInt(form.courseId)
          })
        });
        setEditingId(null);
      } else {
        // Create
        await fetch(`${API_GATEWAY}/enrollment-service/api/enrollments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: parseInt(form.studentId),
            courseId: parseInt(form.courseId)
          })
        });
      }
      setForm({ studentId: '', courseId: '' });
      fetchEnrollments();
    } catch (error) {
      console.error('Error saving enrollment:', error);
    }
  };

  const handleEdit = (enrollment) => {
    setForm({ 
      studentId: enrollment.studentId, 
      courseId: enrollment.courseId 
    });
    setEditingId(enrollment.id);
  };

  const handleCancelEdit = () => {
    setForm({ studentId: '', courseId: '' });
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_GATEWAY}/enrollment-service/api/enrollments/${id}`, {
        method: 'DELETE'
      });
      fetchEnrollments();
    } catch (error) {
      console.error('Error deleting enrollment:', error);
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
      <h1 className="page-title">Enrollments Management</h1>
      
      <div className="grid-2">
        <div className="card">
          <h2>{editingId ? 'Edit Enrollment' : 'Enroll Student'}</h2>
          <form onSubmit={handleSubmit}>
            <select
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              required
            >
              <option value="">Select Student</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} ({student.email})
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
                  {course.courseName} ({course.courseCode})
                </option>
              ))}
            </select>
            <button type="submit">{editingId ? 'Update Enrollment' : 'Enroll Student'}</button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit} style={{backgroundColor: '#6c757d'}}>
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card">
          <h2>All Enrollments ({enrollments.length})</h2>
          <ul className="list">
            {enrollments.map(enrollment => (
              <li key={enrollment.id} className="list-item">
                <div>
                  <strong>{getStudentName(enrollment.studentId)}</strong>
                  <br />
                  <small>enrolled in {getCourseName(enrollment.courseId)}</small>
                </div>
                <div>
                  <button 
                    onClick={() => handleEdit(enrollment)}
                    style={{backgroundColor: '#28a745', marginRight: '10px'}}
                  >
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(enrollment.id)}>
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

export default Enrollments;