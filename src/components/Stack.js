import React, { useState } from 'react'
import './Stack.css'
import './WindowCommon.css'

function Stack({ onClose }) {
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

  const techStack = {
    frontend: [
      { name: 'HTML5', icon: '📄' },
      { name: 'CSS', icon: '🎨' },
      { name: 'JavaScript', icon: '⚡' },
      { name: 'React', icon: '⚛️' },
      { name: 'Dart', icon: '🎯' },
      { name: 'Flutter', icon: '💙' }
    ],
    backend: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Java', icon: '☕︎' },
      { name: 'Spring Boot', icon: '🍃' },
      { name: 'Express.js', icon: '⚡' },
      { name: 'Jupiter', icon: '🪐' },
      { name: 'Python', icon: '🐍' },
      { name: 'MySQL', icon: '🗄️' },
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'REST API', icon: '🔌' }
    ],
    aiMachineLearning: [
      { name: 'OpenAI', icon: '🤖' },
      { name: 'Claude Sonnet', icon: '💥' },
      { name: 'Chatgpt', icon: '֎' },
      { name: 'Claude Code', icon: '💬' },
      { name: 'Codex', icon: '⚙️' }
    ],
    developerTools: [
      { name: 'Git', icon: '🔀' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'VS Code', icon: '💻' },
      { name: 'Cursor', icon: '✨' },
      { name: 'Figma', icon: '🎨' },
      { name: 'Discord', icon: '💬' },
      { name: 'Kiro', icon: '𝒦' },
      { name: 'IntelIJ', icon: '🗜️' },
      { name: 'PyCharm', icon: '👨🏻‍💻' },
      { name: 'Netbeans', icon: '♨️' }
    ]
  }

  return (
    <div className={`stack-window ${isMinimized ? 'minimized' : ''} ${isMaximized ? 'maximized' : ''}`}>
      {/* Window Header */}
      <div className="window-header">
        <div className="window-controls">
          <button className="control-btn close" onClick={handleClose}></button>
          <button className="control-btn minimize" onClick={handleMinimize}></button>
          <button className="control-btn maximize" onClick={handleMaximize}></button>
        </div>
        <div className="window-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="window-icon">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span>Stack</span>
        </div>
        <div className="window-controls-spacer"></div>
      </div>

      {/* Window Content */}
      <div className="stack-content" style={{ display: isMinimized ? 'none' : 'flex' }}>
        <div className="stack-grid">
          {/* Frontend */}
          <div className="stack-category">
            <div className="category-header">
              <svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 18l2-2-2-2M8 6L6 8l2 2"/>
                <path d="M12 2v20"/>
              </svg>
              <h3 className="category-title">Frontend</h3>
            </div>
            <div className="tech-tags">
              {techStack.frontend.map((tech, index) => (
                <div key={index} className="tech-tag">
                  <span className="tech-tag-icon">{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="stack-category">
            <div className="category-header">
              <svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="18" rx="2"/>
                <line x1="2" y1="9" x2="22" y2="9"/>
                <line x1="2" y1="15" x2="22" y2="15"/>
              </svg>
              <h3 className="category-title">Backend</h3>
            </div>
            <div className="tech-tags">
              {techStack.backend.map((tech, index) => (
                <div key={index} className="tech-tag">
                  <span className="tech-tag-icon">{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI & Machine Learning */}
          <div className="stack-category">
            <div className="category-header">
              <svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M9 9h.01M15 9h.01M9 15h6"/>
              </svg>
              <h3 className="category-title">AI & Machine Learning</h3>
            </div>
            <div className="tech-tags">
              {techStack.aiMachineLearning.map((tech, index) => (
                <div key={index} className="tech-tag">
                  <span className="tech-tag-icon">{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Developer Tools and Platforms */}
          <div className="stack-category">
            <div className="category-header">
              <svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
              </svg>
              <h3 className="category-title">Developer Tools and Platforms</h3>
            </div>
            <div className="tech-tags">
              {techStack.developerTools.map((tech, index) => (
                <div key={index} className="tech-tag">
                  <span className="tech-tag-icon">{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stack
