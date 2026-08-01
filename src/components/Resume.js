import React, { useState } from 'react'
import './Resume.css'
import './WindowCommon.css'

function Resume({ onClose }) {
  const [isMinimized, setIsMinimized] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)

  const handleClose = () => {
    window.close()
    setTimeout(() => {
      onClose()
    }, 100)
  }

  const handleMinimize = () => {
    setIsMinimized(!isMinimized)
    if (isMaximized) setIsMaximized(false)
  }

  const handleMaximize = () => {
    setIsMaximized(!isMaximized)
    if (isMinimized) setIsMinimized(false)
  }

  const handleDownload = () => {
    // Create a temporary link to trigger download
    const link = document.createElement('a')
    link.href = '/Andrew_San_Antonio_Resume.pdf'
    link.download = 'Andrew_San_Antonio_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleOpenTab = () => {
    window.open('/Andrew_San_Antonio_Resume.pdf', '_blank')
  }

  return (
    <div className={`resume-window ${isMinimized ? 'minimized' : ''} ${isMaximized ? 'maximized' : ''}`}>
      {/* Window Header */}
      <div className="window-header">
        <div className="window-controls">
          <button className="control-btn close" onClick={handleClose}></button>
          <button className="control-btn minimize" onClick={handleMinimize}></button>
          <button className="control-btn maximize" onClick={handleMaximize}></button>
        </div>
        <div className="window-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="window-icon">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
          </svg>
          <span>Résumé</span>
        </div>
        <div className="window-controls-spacer"></div>
      </div>

      {/* Window Content */}
      <div className="resume-content" style={{ display: isMinimized ? 'none' : 'flex' }}>
        {/* Toolbar */}
        <div className="resume-toolbar">
          <div className="resume-file-info">
            <svg className="resume-file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <path d="M14 2v6h6"/>
            </svg>
            <span className="resume-file-name">Andrew_San_Antonio_Resume.pdf</span>
          </div>
          <div className="resume-actions">
            <button className="resume-btn resume-btn-download" onClick={handleDownload}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              Download
            </button>
            <button className="resume-btn resume-btn-open" onClick={handleOpenTab}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <path d="M15 3h6v6M10 14L21 3"/>
              </svg>
              Open Tab
            </button>
          </div>
        </div>

        {/* Resume Document */}
        <div className="resume-document">
          <div className="resume-page">
            {/* Header */}
            <div className="resume-header">
              <h1 className="resume-name">ANDREW JR. F. SAN ANTONIO</h1>
              <p className="resume-contact">📧 sgandrew290@gmail.com | 📞 +63 922 567 8971</p>
              <p className="resume-contact">📍 Blk 23 Lot 16 & 17 Narra St. Mangga 3 Nagpayong Pinagbuhatan Pasig City</p>
              <p className="resume-contact">
                <a href="https://github.com/AndrewSanAntonio1" target="_blank" rel="noopener noreferrer">GitHub</a> | 
                <a href="https://www.linkedin.com/in/andrew-jr-f-san-antonio-1329b7379/" target="_blank" rel="noopener noreferrer"> LinkedIn</a> | 
                <a href="https://andrews-portfolio-amber.vercel.app/" target="_blank" rel="noopener noreferrer"> Portfolio</a>
              </p>
            </div>

            {/* Education */}
            <div className="resume-section">
              <h2 className="resume-section-title">Education</h2>
              <div className="resume-experience-item">
                <div className="resume-experience-header">
                  <h3 className="resume-job-title">Bachelor of Science in Information Technology</h3>
                  <span className="resume-period">2024 – Present</span>
                </div>
                <p className="resume-company">Jose Rizal University</p>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="resume-section">
              <h2 className="resume-section-title">Technical Skills</h2>
              
              <div className="resume-skills-section">
                <h3 className="resume-skills-title">Backend:</h3>
                <p className="resume-summary">Java, C, Python, Spring Boot, REST API, Spring Data JPA, Hibernate, MySQL, PostgreSQL, DTO, Validation, JUnit</p>
              </div>

              <div className="resume-skills-section">
                <h3 className="resume-skills-title">Game Development:</h3>
                <p className="resume-summary">Godot Engine (GDScript)</p>
              </div>

              <div className="resume-skills-section">
                <h3 className="resume-skills-title">Frontend:</h3>
                <p className="resume-summary">HTML5, CSS3, JavaScript, React, Thymeleaf</p>
              </div>

              <div className="resume-skills-section">
                <h3 className="resume-skills-title">Tools:</h3>
                <p className="resume-summary">Git, GitHub, Postman, Gradle, IntelliJ IDEA, Jira</p>
              </div>
            </div>

            {/* Skills */}
            <div className="resume-section">
              <h2 className="resume-section-title">Skills</h2>
              <p className="resume-summary">Problem Solving: Advanced Mathematics, Calculus, Statistics, Critical Thinking, Analytical Skills</p>
            </div>

            {/* Experience */}
            <div className="resume-section">
              <h2 className="resume-section-title">Experience</h2>
              
              <div className="resume-experience-item">
                <div className="resume-experience-header">
                  <h3 className="resume-job-title">C8nnect IT Solution (QA Intern)</h3>
                  <span className="resume-period">June 2026 – July 2026</span>
                </div>
                <p className="resume-company">Sphere</p>
                <ul className="resume-responsibilities">
                  <li>Performed manual QA testing for HRIS web applications in LGU by executing test cases, reporting defects, verifying bug fixes, validating functionality and UI, and collaborating with developers to ensure software quality and reliability.</li>
                  <li>Reviewed and tested with guidance from Christian Vergara (Senior Software Developer).</li>
                </ul>
              </div>
            </div>

            {/* Projects */}
            <div className="resume-section">
              <h2 className="resume-section-title">Projects</h2>
              
              <div className="resume-experience-item">
                <h3 className="resume-job-title">Math-Worm-Game - (GDScript)</h3>
                <ul className="resume-responsibilities">
                  <li>Develop and Design a Scientific Calculator.</li>
                </ul>
              </div>

              <div className="resume-experience-item">
                <h3 className="resume-job-title">Full Stack Task Flow System - (React, Spring Boot, Git, Postman, MySQL)</h3>
                <ul className="resume-responsibilities">
                  <li>Developed a full-stack TaskFlow Management System using React, Spring Boot, and MySQL.</li>
                  <li>Implemented user management, task creation and tracking, and CRUD functionalities through RESTful APIs.</li>
                  <li>Designed and integrated a relational database using Spring Data JPA and MySQL, enabling efficient task organization and status monitoring.</li>
                  <li>Collaborated with frontend-backend integration to deliver a responsive and user-friendly task management application.</li>
                </ul>
              </div>

              <div className="resume-experience-item">
                <h3 className="resume-job-title">CRUD-API-APP - (Spring Boot, Postman, MySQL)</h3>
                <ul className="resume-responsibilities">
                  <li>Built a RESTful CRUD API using Spring Boot, Spring Data JPA, and MySQL.</li>
                  <li>Implemented user management functionalities including Create, Read, Update, and Delete operations following layered architecture principles.</li>
                </ul>
              </div>

              <div className="resume-experience-item">
                <h3 className="resume-job-title">LibraryManagementSystem - (Spring Boot, React, Three.js, GSAP, Claude, Git, MySQL, Postman)</h3>
                <p className="resume-company">Personal Project</p>
                <ul className="resume-responsibilities">
                  <li>Built a personal Library Management System using Java 25, Spring Boot, Spring Security, JWT, Spring Data JPA, MySQL, MapStruct, and Gradle.</li>
                  <li>Applied SOLID principles, including Single Responsibility (SRP), Open/Closed (OCP), and Dependency Inversion (DIP), while implementing layered architecture, RESTful APIs, authentication, role-based authorization, and CRUD operations.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Resume
