import React, { useState, useRef, useEffect } from 'react'
import './Terminal.css'
import './WindowCommon.css'

function Terminal({ onClose }) {
  const [isMinimized, setIsMinimized] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [commandHistory, setCommandHistory] = useState([])
  const [currentCommand, setCurrentCommand] = useState('')
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef(null)
  const terminalRef = useRef(null)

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

  const commands = {
    help: () => ({
      output: [
        'Available commands:',
        '  help       - Show this help message',
        '  about      - About Andrew San Antonio',
        '  skills     - List technical skills',
        '  projects   - Show projects',
        '  experience - Show work experience',
        '  education  - Show education',
        '  contact    - Show contact information',
        '  clear      - Clear terminal',
        '  whoami     - Display current user',
        '  date       - Show current date and time',
        '  echo       - Echo a message'
      ]
    }),
    about: () => ({
      output: [
        'Andrew Jr. F. San Antonio',
        'IT Professional | Backend Developer | QA Tester',
        '',
        'Motivated IT professional with a strong foundation in backend development',
        'using Spring Boot, Java, and modern web technologies. Experienced in',
        'building RESTful APIs, database management, and QA testing.'
      ]
    }),
    skills: () => ({
      output: [
        'Technical Skills:',
        '',
        'Backend:',
        '  Java, C, Python, Spring Boot, REST API, Spring Data JPA,',
        '  Hibernate, MySQL, PostgreSQL, DTO, Validation, JUnit',
        '',
        'Frontend:',
        '  HTML5, CSS3, JavaScript, React, Thymeleaf',
        '',
        'Tools:',
        '  Git, GitHub, Postman, Gradle, IntelliJ IDEA, Jira',
        '',
        'Game Development:',
        '  Godot Engine (GDScript)'
      ]
    }),
    projects: () => ({
      output: [
        'Projects:',
        '',
        '1. LibraryManagementSystem',
        '   Stack: Spring Boot, React, Three.js, GSAP, MySQL',
        '   Personal project implementing SOLID principles, JWT auth,',
        '   role-based authorization, and RESTful APIs',
        '',
        '2. Full Stack Task Flow System',
        '   Stack: React, Spring Boot, MySQL',
        '   Task management system with CRUD operations',
        '',
        '3. CRUD-API-APP',
        '   Stack: Spring Boot, MySQL, Postman',
        '   RESTful API with user management',
        '',
        '4. Math-Worm-Game',
        '   Stack: Godot Engine (GDScript)',
        '   Educational game with scientific calculator'
      ]
    }),
    experience: () => ({
      output: [
        'Work Experience:',
        '',
        'QA Intern - C8nnect IT Solution (Sphere)',
        'June 2026 - July 2026',
        '  • Performed manual QA testing for HRIS web applications',
        '  • Executed test cases, reported defects, verified bug fixes',
        '  • Collaborated with developers to ensure software quality',
        '  • Worked under guidance of Christian Vergara (Senior Developer)'
      ]
    }),
    education: () => ({
      output: [
        'Education:',
        '',
        'Bachelor of Science in Information Technology',
        'Jose Rizal University',
        '2024 - Present'
      ]
    }),
    contact: () => ({
      output: [
        'Contact Information:',
        '',
        'Email:     sgandrew290@gmail.com',
        'Phone:     +63 922 567 8971',
        'GitHub:    https://github.com/AndrewSanAntonio1',
        'LinkedIn:  https://www.linkedin.com/in/andrew-jr-f-san-antonio-1329b7379/',
        'Portfolio: https://andrews-portfolio-amber.vercel.app/',
        'Location:  Pinagbuhatan, Pasig City, Philippines'
      ]
    }),
    clear: () => ({ clear: true }),
    whoami: () => ({ output: ['visitor'] }),
    date: () => ({ output: [new Date().toString()] }),
    echo: (args) => ({ output: [args.join(' ')] })
  }

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim()
    if (!trimmedCmd) return

    const [command, ...args] = trimmedCmd.split(' ')
    const lowerCommand = command.toLowerCase()

    let result
    if (commands[lowerCommand]) {
      result = commands[lowerCommand](args)
    } else {
      result = { output: [`Command not found: ${command}. Type "help" for available commands.`] }
    }

    if (result.clear) {
      setCommandHistory([])
    } else {
      setCommandHistory(prev => [
        ...prev,
        { command: trimmedCmd, output: result.output }
      ])
    }

    setCurrentCommand('')
    setHistoryIndex(-1)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(currentCommand)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setCurrentCommand(commandHistory[newIndex].command)
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1)
          setCurrentCommand('')
        } else {
          setHistoryIndex(newIndex)
          setCurrentCommand(commandHistory[newIndex].command)
        }
      }
    }
  }

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [commandHistory])

  useEffect(() => {
    if (!isMinimized && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isMinimized, commandHistory])

  return (
    <div className={`terminal-window ${isMinimized ? 'minimized' : ''} ${isMaximized ? 'maximized' : ''}`}>
      {/* Window Header */}
      <div className="window-header">
        <div className="window-controls">
          <button className="control-btn close" onClick={handleClose}></button>
          <button className="control-btn minimize" onClick={handleMinimize}></button>
          <button className="control-btn maximize" onClick={handleMaximize}></button>
        </div>
        <div className="window-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="window-icon">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="M6 8l4 4-4 4M12 16h6"/>
          </svg>
          <span>Terminal</span>
        </div>
        <div className="window-controls-spacer"></div>
      </div>

      {/* Terminal Content */}
      <div className="terminal-content" style={{ display: isMinimized ? 'none' : 'block' }}>
        <div className="terminal-output" ref={terminalRef}>
          {/* Welcome Message */}
          <div className="terminal-welcome">
            <div>Welcome to Ironclad 0.1</div>
            <div>Type "help" to explore.</div>
            <div className="terminal-blank-line"></div>
          </div>

          {/* Command History */}
          {commandHistory.map((item, index) => (
            <div key={index} className="terminal-command-block">
              <div className="terminal-prompt-line">
                <span className="terminal-user">visitor</span>
                <span className="terminal-at">@</span>
                <span className="terminal-host">ros</span>
                <span className="terminal-separator">:~</span>
                <span className="terminal-dollar">$</span>
                <span className="terminal-command-text">{item.command}</span>
              </div>
              {item.output.map((line, lineIndex) => (
                <div key={lineIndex} className="terminal-output-line">{line}</div>
              ))}
              <div className="terminal-blank-line"></div>
            </div>
          ))}

          {/* Current Prompt */}
          <div className="terminal-prompt-line">
            <span className="terminal-user">visitor</span>
            <span className="terminal-at">@</span>
            <span className="terminal-host">ironclad</span>
            <span className="terminal-separator">:~</span>
            <span className="terminal-dollar">$</span>
            <input
              ref={inputRef}
              type="text"
              className="terminal-input"
              value={currentCommand}
              onChange={(e) => setCurrentCommand(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              spellCheck="false"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Terminal
