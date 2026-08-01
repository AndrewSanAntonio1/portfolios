import React, { useState } from 'react'
import './MacBookPortfolio.css'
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
        <div className="desktop" style={{ 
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
          {activeSection === 'settings' && <Settings onClose={() => setActiveSection(null)} wallpaper={wallpaper} setWallpaper={setWallpaper} />}
        </div>

        {/* macOS Dock Navigation */}
        <div className="dock-container">
          <div className="dock">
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
