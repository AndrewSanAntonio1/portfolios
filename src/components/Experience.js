import React, { useState } from 'react'
import './Experience.css'
import './WindowCommon.css'

function Experience({ onClose }) {
  const [isMinimized, setIsMinimized] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [currentFolder, setCurrentFolder] = useState(null)
  const [currentFile, setCurrentFile] = useState(null)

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

  const handleBack = () => {
    if (currentFile) {
      setCurrentFile(null)
    } else {
      setCurrentFolder(null)
    }
  }

  const folders = [
    { name: 'Work', items: 2 },
    { name: 'Education', items: 3 },
    { name: 'Certifications', items: 3 },
    { name: 'Chess Achievements', items: 4 }
  ]

  const workFiles = [
    { 
      name: 'quality-assurance-intern.md', 
      status: 'WORK', 
      color: 'green',
      number: '01',
      title: 'Software Quality Assurance Intern',
      company: 'C8nnect IT Solutions Corporation',
      period: 'June 2026 - Present',
      location: 'Philippines',
      type: 'Remote',
      arrangement: 'Internship',
      description: 'Supported quality assurance activities for the LGU HRIS by performing manual testing, documenting software defects, validating bug fixes, and ensuring reliable, user-friendly, and accurate system performance.',
      responsibilities: [
        'Executed manual test cases to identify defects and verify HRIS system functionality across multiple modules.',
        'Collaborated with developers to report bugs, validate fixes, and improve overall software quality consistently.',
        'Documented test results, performed regression testing, and ensured reliable HRIS functionality before system deployment.'
      ]
    },
    { 
      name: 'backend-developer.md', 
      status: 'WORK', 
      color: 'red',
      number: '02',
      title: 'Backend Developer Intern',
      company: 'C8nnect IT Solutions Corporation',
      period: 'July 2026 - Present',
      location: 'Philippines',
      type: 'Remote',
      arrangement: 'Internship',
      description: 'Developed and maintained backend services using Spring Boot, built RESTful APIs, integrated databases, implemented business logic, and collaborated with the team to deliver scalable and reliable applications.',
      responsibilities: [
        'Developed RESTful APIs using Spring Boot to support scalable and maintainable backend applications.',
        'Designed and integrated database models while implementing business logic for core application features.',
        'Collaborated with developers to debug issues, optimize performance, and ensure reliable backend system functionality.'
      ]
    }
  ]

  const educationFiles = [
    { 
      name: 'rizal-high-school.md', 
      status: 'EDUCATION', 
      color: 'green',
      number: '01',
      title: 'Rizal High School',
      company: 'Accountancy Business Management',
      period: 'June 2022 - May 2024',
      location: 'Philippines',
      type: 'ABM',
      arrangement: 'Accountancy',
      description: 'I learned business how handle and communicate to other person.',
      responsibilities: []
    },
    {
      name: 'jose-rizal-university.md', 
      status: 'EDUCATION', 
      color: 'blue',
      number: '02',
      title: 'Jose Rizal University',
      company: 'Bachelor Science in Applied Mathematics',
      period: 'June 2024 - December 2024',
      location: 'Mandaluyong City',
      type: 'BSAM',
      arrangement: 'Mathematics',
      description: 'I learned Advanced calculus to improve my skills and C programming language.I am the current and one and only person that take this course in this time',
      responsibilities: []
    },
    {
      name: 'jose-rizal-university.md', 
      status: 'EDUCATION', 
      color: 'red',
      number: '03',
      title: 'Jose Rizal University',
      company: 'Bachelor Science in Information Technology',
      period: 'January 2025 - June 2029',
      location: 'Mandaluyong City',
      type: 'BSIT',
      arrangement: 'Software and Hardware',
      description: 'I learned Programming skills like Java, SQL. This course will be choose of skills for me of i want to become in the future.',
      responsibilities: []
    }
  ]

  const certificationFiles = [
    { 
      name: 'it-certiport-database.md', 
      status: 'VALID', 
      color: 'orange',
      title: 'IT Certiport Databases',
      company: 'JRU',
      period: '2026',
      description: 'Successfully earned the IT Specialist Certiport Database certification, strengthening my SQL, database design, and management skills.'
    },
    { 
      name: 'kiro-workshop-ai-powered-development.md', 
      status: 'VALID', 
      color: 'cyan',
      title: 'Seminar',
      company: 'Amazon Web Services JRU',
      period: '2026',
      description: 'I recently earned a Certificate of Participation from the AWS Kiro Workshop.'
    },
    { 
      name: 'datacamp-scholar.md', 
      status: 'VALID', 
      color: 'blue',
      title: 'DataCamp Scholar',
      company: 'Online Platform',
      period: '2026',
      description: 'Proud to have earned a Certificate from DataCamp Scholar in partnership with the AWS Learning Club at JRU.'
    }
  ]

  const chessAchievementsFiles = [
    { 
      name: 'ncr-representative.md', 
      status: 'Team Silver Medalist', 
      color: 'orange',
      number: '01',
      title: 'Regional Chess Championship',
      company: 'School event',
      period: 'May 2024',
      location: 'Paranaque',
      type: 'Tournament',
      arrangement: 'Team Silver Medalist',
      description: 'This tournament give me a experience once in a regional to play another player from different schools like uaap and ncaa.',
      responsibilities: [
        'The tournament give me opportunity to recruit in team and request for uaap and ncaa to me to apply scholar.',
        'Demonstrated strategic mastery in classical time control format.',
        'Represented the region in national-level competitions.'
      ]
    },
    { 
      name: 'pasig-grassroot-open-chess-tournament.md', 
      status: 'Champion', 
      color: 'green',
      number: '02',
      title: 'Pasig Grassroot Open Chess Tournament',
      company: 'Pasig Grassroots',
      period: '2024',
      location: 'Pasig City',
      type: 'Tournament',
      arrangement: 'Champion',
      description: 'Competed in the Grassroot Chess Tournament in Pasig, where I faced national masters and UAAP varsity players. After seven competitive rounds, I emerged as the tournament champion, making it one of my proudest chess achievements.',
      responsibilities: [
      'Competed against national masters and UAAP varsity players in seven competitive tournament rounds.',
      'Applied strategic thinking, decision-making, and problem-solving under competitive time constraints.',
      'Demonstrated discipline, resilience, and sportsmanship while representing my skills throughout the tournament.'
      ]
    },
    { 
      name: 'ncfp-philippine-national-classification.md', 
      status: 'Rated', 
      color: 'green',
      number: '03',
      title: 'Advanced Section',
      company: 'NCFP National',
      period: '2026',
      location: 'Malolos Bulacan',
      type: 'Tournament',
      arrangement: 'Champion',
      description: 'Won the NCFP National Advanced Section Championship in Malolos, Bulacan, demonstrating consistent performance, strategic decision-making, and resilience against strong competitive players throughout the tournament.',
      responsibilities: [
      'Competed against highly skilled players in the NCFP National Advanced Section tournament.',
      'Applied advanced chess strategies, tactical calculations, and effective time management during every match.',
      'Maintained focus, discipline, and sportsmanship while achieving the championship title.'
      ]
    },
    { 
      name: 'ncaa-season-100-chess-tournament.md', 
      status: 'NCAA', 
      color: 'red',
      number: '04',
      title: 'NCAA Team Event',
      company: 'NCAA',
      period: '2024',
      location: 'Manila',
      type: 'Tournament',
      arrangement: '2nd runner up',
      description: 'Represented my university in the NCAA Season 100 Chess Team Event in Manila, contributing to the teams strong performance and earning the 2nd Runner-Up title through consistent play and teamwork.',
      responsibilities: [
      'Represented the university in the NCAA Season 100 Chess Team Event.',
      'Contributed to team success through strategic gameplay and consistent tournament performance.',
      'Demonstrated teamwork, discipline, and sportsmanship throughout the national collegiate competition.'
      ]
    }
  ]

  const getCurrentFiles = () => {
    if (currentFolder === 'Work') return workFiles
    if (currentFolder === 'Education') return educationFiles
    if (currentFolder === 'Certifications') return certificationFiles
    if (currentFolder === 'Chess Achievements') return chessAchievementsFiles
    return []
  }

  const getStatusColor = (color) => {
    const colors = {
      orange: '#f59e0b',
      purple: '#a855f7',
      green: '#22c55e',
      cyan: '#06b6d4',
      blue: '#3b82f6'
    }
    return colors[color] || '#3b82f6'
  }

  return (
    <div className={`experience-window ${isMinimized ? 'minimized' : ''} ${isMaximized ? 'maximized' : ''}`}>
      {/* Window Header */}
      <div className="window-header">
        <div className="window-controls">
          <button className="control-btn close" onClick={handleClose}></button>
          <button className="control-btn minimize" onClick={handleMinimize}></button>
          <button className="control-btn maximize" onClick={handleMaximize}></button>
        </div>
        <div className="window-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="window-icon">
            <path d="M20 7h-9M14 17H5M15 3l-5 18"/>
          </svg>
          <span>Experience</span>
        </div>
        <div className="window-controls-spacer"></div>
      </div>

      {/* Window Content */}
      <div className="experience-content" style={{ display: isMinimized ? 'none' : 'flex' }}>
        {/* Top Bar */}
        <div className="experience-toolbar">
          {(currentFolder || currentFile) && (
            <button className="back-button" onClick={handleBack}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
          )}
          <span className="experience-path">
            ~/experience{currentFolder ? `/${currentFolder.toLowerCase()}` : ''}{currentFile ? `/${currentFile.name}` : ''}
          </span>
          {currentFile && (
            <button className="preview-button">Preview</button>
          )}
          {!currentFile && (
            <span className="experience-count">
              {currentFolder ? getCurrentFiles().length : folders.length} {currentFolder ? 'items' : 'folders'}
            </span>
          )}
        </div>

        {/* Content Area */}
        {currentFile ? (
          // File Detail View
          <div className="file-detail">
            <div className="file-detail-container">
              <div className="file-detail-header">
                <div className="file-detail-status-badge" style={{ background: getStatusColor(currentFile.color) }}>
                  {currentFile.status}
                </div>
                <h1 className="file-detail-title">{currentFile.title}</h1>
                <p className="file-detail-technologies">{currentFile.company}</p>
              </div>

              <div className="file-detail-body">
                <div className="file-detail-section">
                  <h3 className="file-detail-section-title">DESCRIPTION</h3>
                  <p className="file-detail-description">{currentFile.description}</p>
                </div>

                {currentFile.responsibilities && currentFile.responsibilities.length > 0 && (
                  <div className="file-detail-section">
                    <h3 className="file-detail-section-title">RESPONSIBILITIES</h3>
                    <ul className="responsibilities-list">
                      {currentFile.responsibilities.map((resp, idx) => (
                        <li key={idx}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {(currentFile.location || currentFile.type || currentFile.arrangement) && (
                  <div className="file-detail-section">
                    <h3 className="file-detail-section-title">DETAILS</h3>
                    <div className="tech-stack-badges">
                      {currentFile.location && <span className="tech-badge">{currentFile.location}</span>}
                      {currentFile.type && <span className="tech-badge">{currentFile.type}</span>}
                      {currentFile.arrangement && <span className="tech-badge">{currentFile.arrangement}</span>}
                      {currentFile.period && <span className="tech-badge">{currentFile.period}</span>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : !currentFolder ? (
          // Folders Grid
          <div className="experience-grid">
            {folders.map((folder, index) => (
              <div 
                key={index} 
                className="experience-folder"
                onClick={() => setCurrentFolder(folder.name)}
              >
                <div className="folder-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-7l-2-2H5a2 2 0 0 0-2 2z"/>
                    <line x1="3" y1="7" x2="21" y2="7" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="folder-name">{folder.name}</div>
                <div className="folder-count">{folder.items} items</div>
              </div>
            ))}
          </div>
        ) : (
          // Timeline List View
          <div className="experience-timeline">
            <div className="timeline-container">
              {getCurrentFiles().map((file, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-number" style={{ borderColor: getStatusColor(file.color), color: getStatusColor(file.color) }}>
                      {file.number}
                    </div>
                    {index < getCurrentFiles().length - 1 && <div className="timeline-line"></div>}
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div className="timeline-left">
                        <div className="timeline-badge" style={{ background: getStatusColor(file.color) }}>
                          {file.status}
                        </div>
                        <h3 className="timeline-title">{file.title}</h3>
                        <p className="timeline-company">{file.company}</p>
                        {(file.location || file.type || file.arrangement) && (
                          <div className="timeline-meta">
                            {file.location && <span className="meta-tag">{file.location}</span>}
                            {file.type && <span className="meta-tag">{file.type}</span>}
                            {file.arrangement && <span className="meta-tag">{file.arrangement}</span>}
                          </div>
                        )}
                      </div>
                      <div className="timeline-right">
                        <span className="timeline-period">{file.period}</span>
                      </div>
                    </div>
                    <p className="timeline-description">{file.description}</p>
                    {file.responsibilities && file.responsibilities.length > 0 && (
                      <ul className="timeline-responsibilities">
                        {file.responsibilities.map((resp, idx) => (
                          <li key={idx}>{resp}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Experience
