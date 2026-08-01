import React, { useState } from 'react'
import './Projects.css'
import './WindowCommon.css'

function Projects({ onClose }) {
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

  const projects = [
    { name: 'Development', items: 5 },
    { name: 'UI Mockups', items: 4 }
  ]

  const developmentFiles = [
    { 
      name: 'zion-crafts-fabrication-system.md', 
      status: 'IN PROGRESS', 
      color: 'orange',
      title: 'Zion Crafts Fabrication System',
      description: 'No project information has been added yet.'
    },
    { 
      name: 'printchum.md', 
      status: 'SHIPPED', 
      color: 'purple',
      title: 'Printchum',
      description: 'No project information has been added yet.'
    },
    { 
      name: 'solana-fundraising-skill.md', 
      status: 'SHIPPED', 
      color: 'green',
      title: 'Solana Fundraising Skill',
      description: 'No project information has been added yet.'
    },
    { 
      name: 'socschain.md', 
      status: 'CAPSTONE', 
      color: 'cyan',
      title: 'Socschain',
      description: 'No project information has been added yet.'
    },
    { 
      name: 'athletyc.md', 
      status: 'PROJECT', 
      color: 'blue',
      title: 'Athletyc',
      description: 'No project information has been added yet.'
    }
  ]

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
    <div className={`projects-window ${isMinimized ? 'minimized' : ''} ${isMaximized ? 'maximized' : ''}`}>
      {/* Window Header */}
      <div className="window-header">
        <div className="window-controls">
          <button className="control-btn close" onClick={handleClose}></button>
          <button className="control-btn minimize" onClick={handleMinimize}></button>
          <button className="control-btn maximize" onClick={handleMaximize}></button>
        </div>
        <div className="window-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="window-icon">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <path d="M3 9h18M9 21V9"/>
          </svg>
          <span>Projects</span>
        </div>
        <div className="window-controls-spacer"></div>
      </div>

      {/* Window Content */}
      <div className="projects-content" style={{ display: isMinimized ? 'none' : 'flex' }}>
        {/* Top Bar */}
        <div className="projects-toolbar">
          {(currentFolder || currentFile) && (
            <button className="back-button" onClick={handleBack}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
          )}
          <span className="projects-path">
            ~/projects{currentFolder ? `/${currentFolder.toLowerCase()}` : ''}{currentFile ? `/${currentFile.name}` : ''}
          </span>
          {currentFile && (
            <button className="preview-button">Preview</button>
          )}
          {!currentFile && (
            <span className="projects-count">
              {currentFolder ? developmentFiles.length : projects.length} {currentFolder ? 'items' : 'folders'}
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
            <p className="file-detail-description">{currentFile.description}</p>
          </div>
        ) : !currentFolder ? (
          // Folders Grid
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="project-folder"
                onClick={() => project.name === 'Development' && setCurrentFolder(project.name)}
              >
                <div className="folder-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-7l-2-2H5a2 2 0 0 0-2 2z"/>
                    <line x1="3" y1="7" x2="21" y2="7" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="folder-name">{project.name}</div>
                <div className="folder-count">{project.items} items</div>
              </div>
            ))}
          </div>
        ) : (
          // Files Grid
          <div className="projects-grid">
            {developmentFiles.map((file, index) => (
              <div 
                key={index} 
                className="project-file"
                onClick={() => setCurrentFile(file)}
              >
                <div className="file-icon" style={{ '--file-color': getStatusColor(file.color) }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <path d="M14 2v6h6"/>
                    <line x1="8" y1="13" x2="16" y2="13"/>
                    <line x1="8" y1="17" x2="16" y2="17"/>
                  </svg>
                  <div className="file-status" style={{ background: getStatusColor(file.color) }}>
                    {file.status}
                  </div>
                </div>
                <div className="file-name">{file.name}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Projects
