import React, { useState } from 'react'
import './MacBookPortfolio.css'
import './MobileOverrides.css'
import About from './About'
import Projects from './Projects'
import Experience from './Experience'
import Stack from './Stack'
import Resume from './Resume'
import Contact from './Contact'
import Terminal from './Terminal'
import Settings from './Settings'

function MacBookPortfolio() {
  const [activeSection, setActiveSection] = useState('about')
  const [wallpaper, setWallpaper] = useState('design1')
  const [dockDensity, setDockDensity] = useState('comfortable')
  const [interfaceMotion, setInterfaceMotion] = useState(true)
  const [isLauncherOpen, setIsLauncherOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  // Update time every minute
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  const handleAppLaunch = (section) => {
    setActiveSection(section)
    setIsLauncherOpen(false)
  }

  const formatTime = () => {
    const options = { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    return currentTime.toLocaleString('en-US', options)
  }

  const getSectionName = () => {
    const names = {
      'about': 'About',
      'projects': 'Projects',
      'experience': 'Experience',
      'stack': 'Stack',
      'resume': 'Resume',
      'contact': 'Contact',
      'terminal': 'Terminal',
      'settings': 'Settings'
    }
    return names[activeSection] || 'About'
  }

  const getWallpaperStyle = () => {
    const wallpapers = {
      'design1': 'url(/designs/design1.webp)',
      'design3': 'url(/designs/design3.jpg)',
      'design4': 'url(/designs/design4.jpg)',
      'design5': 'url(/designs/design5.jpg)',
      'design6': 'url(/designs/design6.jpg)',
      'design7': 'url(/designs/design7.jpg)'
    }
    return wallpapers[wallpaper] || wallpapers['design1']
  }

  return (
    <div className="macbook-container">
      {/* MacBook Screen */}
      <div className="macbook-screen">
        {/* Mobile Status Bar - Must be first */}
        <div className="mobile-status-bar">
          <div className="status-bar-left">
            <span className="status-bar-brand">IRONCLAD</span>
            <span className="status-bar-section">{getSectionName()}</span>
          </div>
          <div className="status-bar-right">
            <svg className="status-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <svg className="status-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
            </svg>
            <span className="status-bar-time">{formatTime()}</span>
          </div>
        </div>

        {/* Top Menu Bar */}
        <div className="menu-bar">
          <div className="menu-left">
            <span className="apple-logo"></span>
            <span className="menu-item">Finder</span>
            <span className="menu-item">File</span>
            <span className="menu-item">Edit</span>
            <span className="menu-item">View</span>
          </div>
          <div className="menu-right">
            <span className="menu-icon">🔋</span>
            <span className="menu-icon">📶</span>
            <span className="time">12:30 PM</span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className={`desktop ${interfaceMotion ? 'motion-enabled' : 'motion-disabled'}`} style={{ 
          backgroundImage: getWallpaperStyle(),
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}>
          {/* Show About Component */}
          {activeSection === 'about' && <About onClose={() => setActiveSection(null)} />}
          {activeSection === 'projects' && <Projects onClose={() => setActiveSection(null)} />}
          {activeSection === 'experience' && <Experience onClose={() => setActiveSection(null)} />}
          {activeSection === 'stack' && <Stack onClose={() => setActiveSection(null)} />}
          {activeSection === 'resume' && <Resume onClose={() => setActiveSection(null)} />}
          {activeSection === 'contact' && <Contact onClose={() => setActiveSection(null)} />}
          {activeSection === 'terminal' && <Terminal onClose={() => setActiveSection(null)} />}
          {activeSection === 'settings' && <Settings onClose={() => setActiveSection(null)} wallpaper={wallpaper} setWallpaper={setWallpaper} dockDensity={dockDensity} setDockDensity={setDockDensity} interfaceMotion={interfaceMotion} setInterfaceMotion={setInterfaceMotion} />}
        </div>

        {/* macOS Dock Navigation */}
        <div className="dock-container">
          <div className={`dock ${dockDensity === 'compact' ? 'dock-compact' : 'dock-comfortable'}`}>
            <div className={`dock-item ${activeSection === 'about' ? 'active' : ''}`} data-tooltip="About" onClick={() => setActiveSection('about')}>
              <div className="dock-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="4"/>
                  <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
                </svg>
              </div>
              {activeSection === 'about' && <div className="dock-indicator"></div>}
            </div>
            
            <div className={`dock-item ${activeSection === 'projects' ? 'active' : ''}`} data-tooltip="Projects" onClick={() => setActiveSection('projects')}>
              <div className="dock-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M3 9h18M9 21V9"/>
                </svg>
              </div>
              {activeSection === 'projects' && <div className="dock-indicator"></div>}
            </div>
            
            <div className={`dock-item ${activeSection === 'experience' ? 'active' : ''}`} data-tooltip="Experience" onClick={() => setActiveSection('experience')}>
              <div className="dock-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2"/>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
              </div>
              {activeSection === 'experience' && <div className="dock-indicator"></div>}
            </div>
            
            <div className={`dock-item ${activeSection === 'stack' ? 'active' : ''}`} data-tooltip="Stack" onClick={() => setActiveSection('stack')}>
              <div className="dock-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              {activeSection === 'stack' && <div className="dock-indicator"></div>}
            </div>
            
            <div className={`dock-item ${activeSection === 'resume' ? 'active' : ''}`} data-tooltip="Resume" onClick={() => setActiveSection('resume')}>
              <div className="dock-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                </svg>
              </div>
              {activeSection === 'resume' && <div className="dock-indicator"></div>}
            </div>
            
            <div className={`dock-item ${activeSection === 'contact' ? 'active' : ''}`} data-tooltip="Contact" onClick={() => setActiveSection('contact')}>
              <div className="dock-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <path d="M3 7l9 6 9-6"/>
                </svg>
              </div>
              {activeSection === 'contact' && <div className="dock-indicator"></div>}
            </div>
            
            <div className={`dock-item ${activeSection === 'terminal' ? 'active' : ''}`} data-tooltip="Terminal" onClick={() => setActiveSection('terminal')}>
              <div className="dock-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M6 8l4 4-4 4M12 16h6"/>
                </svg>
              </div>
              {activeSection === 'terminal' && <div className="dock-indicator"></div>}
            </div>
            
            <div className={`dock-item ${activeSection === 'settings' ? 'active' : ''}`} data-tooltip="Settings" onClick={() => setActiveSection('settings')}>
              <div className="dock-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2l4.2 4.2M1 12h6m6 0h6M5.6 18.4l4.2-4.2m4.2-4.2l4.2-4.2"/>
                </svg>
              </div>
              {activeSection === 'settings' && <div className="dock-indicator"></div>}
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-button" onClick={() => setIsLauncherOpen(true)} aria-label="Open Menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="1"/>
            <circle cx="12" cy="5" r="1"/>
            <circle cx="12" cy="19" r="1"/>
            <circle cx="5" cy="12" r="1"/>
            <circle cx="19" cy="12" r="1"/>
            <circle cx="7.5" cy="7.5" r="1"/>
            <circle cx="16.5" cy="7.5" r="1"/>
            <circle cx="7.5" cy="16.5" r="1"/>
            <circle cx="16.5" cy="16.5" r="1"/>
          </svg>
        </button>

        {/* Mobile App Launcher Overlay */}
        <div className={`app-launcher-overlay ${isLauncherOpen ? 'open' : ''}`} onClick={() => setIsLauncherOpen(false)}>
          <div className="app-launcher-content" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button className="launcher-close-btn" onClick={() => setIsLauncherOpen(false)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>

            {/* App Grid */}
            <div className="app-grid">
              <div className="app-icon" onClick={() => handleAppLaunch('about')}>
                <div className="app-icon-bg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
                  </svg>
                </div>
                <span className="app-label">About</span>
              </div>

              <div className="app-icon" onClick={() => handleAppLaunch('projects')}>
                <div className="app-icon-bg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M3 9h18M9 21V9"/>
                  </svg>
                </div>
                <span className="app-label">Projects</span>
              </div>

              <div className="app-icon" onClick={() => handleAppLaunch('experience')}>
                <div className="app-icon-bg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </div>
                <span className="app-label">Experience</span>
              </div>

              <div className="app-icon" onClick={() => handleAppLaunch('stack')}>
                <div className="app-icon-bg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span className="app-label">Stack</span>
              </div>

              <div className="app-icon" onClick={() => handleAppLaunch('resume')}>
                <div className="app-icon-bg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                  </svg>
                </div>
                <span className="app-label">Resume</span>
              </div>

              <div className="app-icon" onClick={() => handleAppLaunch('contact')}>
                <div className="app-icon-bg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <path d="M3 7l9 6 9-6"/>
                  </svg>
                </div>
                <span className="app-label">Contact</span>
              </div>

              <div className="app-icon" onClick={() => handleAppLaunch('terminal')}>
                <div className="app-icon-bg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M6 8l4 4-4 4M12 16h6"/>
                  </svg>
                </div>
                <span className="app-label">Terminal</span>
              </div>

              <div className="app-icon" onClick={() => handleAppLaunch('settings')}>
                <div className="app-icon-bg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2l4.2 4.2M1 12h6m6 0h6M5.6 18.4l4.2-4.2m4.2-4.2l4.2-4.2"/>
                  </svg>
                </div>
                <span className="app-label">Settings</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MacBook Base/Keyboard - Hidden */}
      {/* <div className="macbook-base">
        <div className="keyboard"></div>
        <div className="trackpad"></div>
      </div> */}
    </div>
  )
}

export default MacBookPortfolio
