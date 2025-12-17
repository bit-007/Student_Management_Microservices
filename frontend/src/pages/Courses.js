import React, { useState, useEffect } from 'react';

const API_GATEWAY = 'http://localhost:8080';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ courseName: '', courseCode: '', credits: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const loadData = async () => {
      if (isMounted) {
        await fetchCourses();
      }
    };
    
    loadData();
    
    return () => {
      isMounted = false;
    };
  }, []);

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
        await fetch(`${API_GATEWAY}/course-service/api/courses/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, credits: parseInt(form.credits) })
        });
        setEditingId(null);
      } else {
        // Create
        await fetch(`${API_GATEWAY}/course-service/api/courses`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, credits: parseInt(form.credits) })
        });
      }
      setForm({ courseName: '', courseCode: '', credits: '' });
      fetchCourses();
    } catch (error) {
      console.error('Error saving course:', error);
    }
  };

  const handleEdit = (course) => {
    setForm({ 
      courseName: course.courseName, 
      courseCode: course.courseCode, 
      credits: course.credits 
    });
    setEditingId(course.id);
  };

  const handleCancelEdit = () => {
    setForm({ courseName: '', courseCode: '', credits: '' });
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_GATEWAY}/course-service/api/courses/${id}`, {
        method: 'DELETE'
      });
      fetchCourses();
    } catch (error) {
      console.error('Error deleting course:', error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Courses Management</h1>
      
      <div className="grid-2">
        <div className="card">
          <h2>{editingId ? 'Edit Course' : 'Add New Course'}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Course Name"
              value={form.courseName}
              onChange={(e) => setForm({ ...form, courseName: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Course Code"
              value={form.courseCode}
              onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Credits"
              value={form.credits}
              onChange={(e) => setForm({ ...form, credits: e.target.value })}
              required
            />
            <button type="submit">{editingId ? 'Update Course' : 'Add Course'}</button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit} style={{backgroundColor: '#6c757d'}}>
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card">
          <h2>All Courses ({courses.length})</h2>
          <ul className="list">
            {courses.map(course => (
              <li key={course.id} className="list-item">
                <div>
                  <strong>{course.courseName}</strong> ({course.courseCode})
                  <br />
                  <small>{course.credits} Credits</small>
                </div>
                <div>
                  <button 
                    onClick={() => handleEdit(course)}
                    style={{backgroundColor: '#28a745', marginRight: '10px'}}
                  >
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(course.id)}>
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

export default Courses;