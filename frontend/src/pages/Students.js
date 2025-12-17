import React, { useState, useEffect } from 'react';

const API_GATEWAY = 'http://localhost:8080';

function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const loadData = async () => {
      if (isMounted) {
        await fetchStudents();
      }
    };
    
    loadData();
    
    return () => {
      isMounted = false;
    };
  }, []);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update
        await fetch(`${API_GATEWAY}/student-service/api/students/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
        setEditingId(null);
      } else {
        // Create
        await fetch(`${API_GATEWAY}/student-service/api/students`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
      }
      setForm({ name: '', email: '' });
      fetchStudents();
    } catch (error) {
      console.error('Error saving student:', error);
    }
  };

  const handleEdit = (student) => {
    setForm({ name: student.name, email: student.email });
    setEditingId(student.id);
  };

  const handleCancelEdit = () => {
    setForm({ name: '', email: '' });
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_GATEWAY}/student-service/api/students/${id}`, {
        method: 'DELETE'
      });
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Students Management</h1>
      
      <div className="grid-2">
        <div className="card">
          <h2>{editingId ? 'Edit Student' : 'Add New Student'}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Student Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <button type="submit">{editingId ? 'Update Student' : 'Add Student'}</button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit} style={{backgroundColor: '#6c757d'}}>
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card">
          <h2>All Students ({students.length})</h2>
          <ul className="list">
            {students.map(student => (
              <li key={student.id} className="list-item">
                <div>
                  <strong>{student.name}</strong>
                  <br />
                  <small>{student.email}</small>
                </div>
                <div>
                  <button 
                    onClick={() => handleEdit(student)}
                    style={{backgroundColor: '#28a745', marginRight: '10px'}}
                  >
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(student.id)}>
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

export default Students;