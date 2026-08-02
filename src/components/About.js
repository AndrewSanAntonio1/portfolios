import React, { useState } from 'react'
import './About.css'
import './WindowCommon.css'
import { useDraggable } from '../hooks/useDraggable'

function About({ onClose }) {
  const [isMinimized, setIsMinimized] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const { handleMouseDown, getWindowStyle } = useDraggable(isMaximized)

  const handleClose = () => {
    // Try to close the browser window/tab
    window.close()
    
    // If window.close() is blocked by the browser, hide the component immediately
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

  return (
    <div 
      className={`about-window ${isMinimized ? 'minimized' : ''} ${isMaximized ? 'maximized' : ''}`}
      style={getWindowStyle(isMinimized)}
    >
      {/* Window Header */}
      <div className="window-header" onMouseDown={handleMouseDown}>
        <div className="window-controls">
          <button className="control-btn close" onClick={handleClose}></button>
          <button className="control-btn minimize" onClick={handleMinimize}></button>
          <button className="control-btn maximize" onClick={handleMaximize}></button>
        </div>
        <div className="window-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="window-icon">
            <circle cx="12" cy="8" r="4"/>
            <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
          </svg>
          <span>About</span>
        </div>
        <div className="window-controls-spacer"></div>
      </div>

      {/* Window Content - Always rendered, just hidden when minimized */}
      <div className="about-content" style={{ display: isMinimized ? 'none' : 'flex' }}>
        {/* Left Sidebar */}
        <div className="about-sidebar">
          <div className="profile-section">
            <div className="profile-image">
              <img src="/profile.jpg" alt="Andrew San Antonio" />
              <div className="status-indicator"></div>
            </div>
            <h2 className="profile-name">Andrew San Antonio</h2>
            <p className="profile-title">Frontend Developer | SpringBoot Developer</p>
            <div className="profile-location">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Pinagbuhatan, Pasig, Philippines</span>
            </div>
          </div>

          <div className="social-links">
            <a href="mailto:@gmail.com" className="social-btn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <path d="M3 7l9 6 9-6"/>
              </svg>
              <span>Email</span>
            </a>
            <a href="https://github.com/AndrewSanAntonio1" className="social-btn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/andrew-jr-f-san-antonio-1329b7379/" className="social-btn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span>LinkedIn</span>
            </a>
            <a href="/Andrew_San_Antonio_Resume.pdf" className="social-btn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
              </svg>
              <span>Résumé</span>
            </a>
          </div>
        </div>

        {/* Right Content */}
        <div className="about-main">
          <div className="intro-label">{'// introduction'}</div>
          <h1 className="intro-title">
            I build responsive and modern mobile & web applications that combine clear interfaces with reliable front-end engineering.
          </h1>
          <p className="intro-text">
            I turn ideas and product requirements into accessible, maintainable, and user-friendly digital experiences.
          </p>
          <p className="intro-text">
            I focus on thoughtful component architecture, responsive behavior, and polished interactions that help every product feel clear, consistent, and enjoyable to use.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
