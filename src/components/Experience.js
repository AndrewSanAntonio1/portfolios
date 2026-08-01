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
    { name: 'Work', items: 1 },
    { name: 'Education', items: 1 },
    { name: 'Certifications', items: 4 },
    { name: 'Chess Achievements', items: 3 }
  ]

  const workFiles = [
    { 
      name: 'mobile-app-developer.md', 
      status: 'WORK', 
      color: 'blue',
      number: '01',
      title: 'Mobile Application Developer',
      company: 'C8nnect IT Solutions Corporation',
      period: 'February 2025 - Present',
      location: 'Philippines',
      type: 'Remote',
      arrangement: 'Internship',
      description: 'Contributing to mobile application development through implementation, collaboration, and quality assurance.',
      responsibilities: [
        'Designed and improved mobile applications to create seamless user experiences.',
        'Collaborated with various teams to integrate client feedback into application features.',
        'Conducted thorough testing to identify and resolve bugs, enhancing overall app performance.'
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
      name: 'aws-certified.md', 
      status: 'VALID', 
      color: 'orange',
      title: 'AWS Certified Developer',
      company: 'Amazon Web Services',
      period: '2023',
      description: 'No certification information has been added yet.'
    },
    { 
      name: 'react-advanced.md', 
      status: 'VALID', 
      color: 'cyan',
      title: 'Advanced React Development',
      company: 'Online Platform',
      period: '2022',
      description: 'No certification information has been added yet.'
    },
    { 
      name: 'javascript-expert.md', 
      status: 'VALID', 
      color: 'cyan',
      title: 'JavaScript Expert Certification',
      company: 'Online Platform',
      period: '2022',
      description: 'No certification information has been added yet.'
    },
    { 
      name: 'nodejs-professional.md', 
      status: 'VALID', 
      color: 'cyan',
      title: 'Node.js Professional',
      company: 'Online Platform',
      period: '2021',
      description: 'No certification information has been added yet.'
    }
  ]

  const chessAchievementsFiles = [
    { 
      name: 'tournament-championship.md', 
      status: 'CHAMPION', 
      color: 'orange',
      number: '01',
      title: 'Regional Chess Championship',
      company: 'Philippines Chess Federation',
      period: 'December 2024',
      location: 'Philippines',
      type: 'Tournament',
      arrangement: 'Champion',
      description: 'Won first place in the regional chess championship competing against top players.',
      responsibilities: [
        'Achieved highest ELO rating in the tournament with consistent performance.',
        'Demonstrated strategic mastery in classical time control format.',
        'Represented the region in national-level competitions.'
      ]
    },
    { 
      name: 'school-chess-club.md', 
      status: 'LEADER', 
      color: 'blue',
      number: '02',
      title: 'Chess Club President',
      company: 'Pamantasan ng Lungsod ng Pasig',
      period: '2023 - 2024',
      location: 'Philippines',
      type: 'Leadership',
      arrangement: 'Club Officer',
      description: 'Led and organized the university chess club, promoting chess culture and competitive play.',
      responsibilities: [
        'Organized weekly chess training sessions and friendly tournaments.',
        'Coordinated inter-university chess competitions and events.',
        'Mentored beginner players and developed training programs.'
      ]
    },
    { 
      name: 'online-chess-rating.md', 
      status: 'RATED', 
      color: 'green',
      number: '03',
      title: 'Online Chess Master',
      company: 'Chess.com / Lichess',
      period: '2022 - Present',
      location: 'Online',
      type: 'Achievement',
      arrangement: 'Master Rating',
      description: 'Achieved master-level ratings on major online chess platforms through consistent play.',
      responsibilities: [
        'Maintained 2200+ rating in rapid time control on Chess.com.',
        'Participated in titled arena tournaments and team battles.',
        'Analyzed games using engine analysis to improve strategic understanding.'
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
            <div className="file-detail-icon" style={{ '--file-color': getStatusColor(currentFile.color) }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <path d="M14 2v6h6"/>
                <line x1="8" y1="13" x2="16" y2="13"/>
                <line x1="8" y1="17" x2="16" y2="17"/>
              </svg>
            </div>
            <div className="file-detail-status" style={{ background: getStatusColor(currentFile.color) }}>
              {currentFile.status}
            </div>
            <h2 className="file-detail-title">{currentFile.title}</h2>
            <p className="file-detail-company">{currentFile.company}</p>
            <p className="file-detail-period">{currentFile.period}</p>
            <p className="file-detail-description">{currentFile.description}</p>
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
        )}
      </div>
    </div>
  )
}

export default Experience
