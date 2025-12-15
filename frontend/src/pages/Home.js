import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to Student Management System</h1>
        <p className="hero-subtitle">Manage students, courses, enrollments, and grades efficiently</p>
      </div>

      <div className="features-grid">
        <Link to="/students" className="feature-card">
          <img src="/images/icons8-students-64.png" alt="Students" className="feature-icon-img" />
          <h3>Students</h3>
          <p>Manage student information, add new students, and view records</p>
        </Link>

        <Link to="/courses" className="feature-card">
          <img src="/images/icons8-online-group-studying-100.png" alt="Courses" className="feature-icon-img" />
          <h3>Courses</h3>
          <p>Create and manage courses with codes and credits</p>
        </Link>

        <Link to="/enrollments" className="feature-card">
          <img src="/images/icons8-enrollment-64.png" alt="Enrollments" className="feature-icon-img" />
          <h3>Enrollments</h3>
          <p>Enroll students in courses and track registrations</p>
        </Link>

        <Link to="/grades" className="feature-card">
          <img src="/images/icons8-report-card-100.png" alt="Grades" className="feature-icon-img" />
          <h3>Grades</h3>
          <p>Assign and manage grades for enrolled students</p>
        </Link>
      </div>

      <div className="info-section">
        <h2>System Architecture</h2>
        <div className="architecture-cards">
          <div className="arch-card">
            <h4>4 Microservices</h4>
            <p>Student, Course, Enrollment & Grade services</p>
          </div>
          <div className="arch-card">
            <h4>API Gateway</h4>
            <p>Single entry point for all requests</p>
          </div>
          <div className="arch-card">
            <h4>Eureka Server</h4>
            <p>Service discovery and registration</p>
          </div>
          <div className="arch-card">
            <h4>MySQL Database</h4>
            <p>Persistent data storage</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;