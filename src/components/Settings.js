import React, { useState } from 'react'
import './Settings.css'
import './WindowCommon.css'

function Settings({ onClose, wallpaper: initialWallpaper, setWallpaper: updateWallpaper, dockDensity: initialDockDensity, setDockDensity: updateDockDensity, interfaceMotion: initialInterfaceMotion, setInterfaceMotion: updateInterfaceMotion }) {
  const [isMinimized, setIsMinimized] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [accentColor, setAccentColor] = useState('violet')
  const [wallpaper, setWallpaper] = useState(initialWallpaper || 'design1')
  const [interfaceMotion, setInterfaceMotion] = useState(initialInterfaceMotion !== undefined ? initialInterfaceMotion : true)
  const [interfaceSounds, setInterfaceSounds] = useState(false)
  const [dockDensity, setDockDensity] = useState(initialDockDensity || 'comfortable')

  const handleWallpaperChange = (newWallpaper) => {
    setWallpaper(newWallpaper)
    if (updateWallpaper) {
      updateWallpaper(newWallpaper)
    }
  }

  const handleDockDensityChange = (density) => {
    setDockDensity(density)
    if (updateDockDensity) {
      updateDockDensity(density)
    }
  }

  const handleInterfaceMotionChange = (enabled) => {
    setInterfaceMotion(enabled)
    if (updateInterfaceMotion) {
      updateInterfaceMotion(enabled)
    }
  }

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

  const accentColors = [
    { id: 'violet', name: 'Violet', color: '#8b5cf6' },
    { id: 'mint', name: 'Mint', color: '#10b981' },
    { id: 'amber', name: 'Amber', color: '#f59e0b' }
  ]

  const wallpapers = [
    { id: 'design1', name: 'Rhino Linux', image: '/designs/design1.webp' },
    { id: 'design3', name: 'Mesh', image: '/designs/design3.jpg' },
    { id: 'design4', name: 'Orbit', image: '/designs/design4.jpg' },
    { id: 'design5', name: 'Quiet', image: '/designs/design5.jpg' },
    { id: 'design6', name: 'Mountains', image: '/designs/design6.jpg' },
    { id: 'design7', name: 'Blue Flow', image: '/designs/design7.jpg' }
  ]

  return (
    <div className={`settings-window ${isMinimized ? 'minimized' : ''} ${isMaximized ? 'maximized' : ''}`}>
      {/* Window Header */}
      <div className="window-header">
        <div className="window-controls">
          <button className="control-btn close" onClick={handleClose}></button>
          <button className="control-btn minimize" onClick={handleMinimize}></button>
          <button className="control-btn maximize" onClick={handleMaximize}></button>
        </div>
        <div className="window-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="window-icon">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2l4.2 4.2M1 12h6m6 0h6M5.6 18.4l4.2-4.2m4.2-4.2l4.2-4.2"/>
          </svg>
          <span>Settings</span>
        </div>
        <div className="window-controls-spacer"></div>
      </div>

      {/* Settings Layout */}
      <div className="settings-layout" style={{ display: isMinimized ? 'none' : 'flex' }}>
        {/* Sidebar */}
        <div className="settings-sidebar">
          <svg className="settings-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          <div>
            <div className="settings-sidebar-title">SYSTEM SETTINGS</div>
            <h1 className="settings-sidebar-heading">Make the workspace yours.</h1>
            <p className="settings-sidebar-description">
              Preferences are saved only in this browser.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="settings-content">
          {/* Accent Color */}
          <div className="settings-section">
            <h2 className="settings-section-title">ACCENT COLOR</h2>
            <div className="accent-colors">
              {accentColors.map(color => (
                <div
                  key={color.id}
                  className={`accent-color-option accent-${color.id} ${accentColor === color.id ? 'active' : ''}`}
                  onClick={() => setAccentColor(color.id)}
                >
                  <div className="accent-color-dot" style={{ background: color.color }}></div>
                  <span className="accent-color-name">{color.name}</span>
                  {accentColor === color.id && (
                    <div className="accent-color-check">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M5 12l5 5L20 7"/>
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Wallpaper */}
          <div className="settings-section">
            <div className="wallpaper-section-header">
              <h2 className="settings-section-title">DESKTOP WALLPAPER</h2>
              <p className="wallpaper-section-subtitle">Choose a background for your desktop</p>
            </div>
            <div className="wallpaper-grid">
              {wallpapers.map(wp => (
                <div
                  key={wp.id}
                  className={`wallpaper-option ${wallpaper === wp.id ? 'active' : ''}`}
                  onClick={() => handleWallpaperChange(wp.id)}
                >
                  <img 
                    src={wp.image} 
                    alt={wp.name}
                    className="wallpaper-image"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  <div className="wallpaper-name">{wp.name}</div>
                  {wallpaper === wp.id && (
                    <div className="wallpaper-check-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M5 12l5 5L20 7"/>
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Interface */}
          <div className="settings-section">
            <h2 className="settings-section-title">INTERFACE</h2>
            <div className="interface-options">
              {/* Interface Motion */}
              <div className="interface-option">
                <div className="interface-option-left">
                  <div className="interface-option-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 7c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2V7z"/>
                      <path d="M7 15l3-3-3-3M12 15h5"/>
                    </svg>
                  </div>
                  <div className="interface-option-info">
                    <h4>Interface motion</h4>
                    <p>Transitions and window animations</p>
                  </div>
                </div>
                <div
                  className={`toggle-switch ${interfaceMotion ? 'active' : ''}`}
                  onClick={() => handleInterfaceMotionChange(!interfaceMotion)}
                >
                  <div className="toggle-switch-handle"></div>
                </div>
              </div>

              {/* Interface Sounds */}
              <div className="interface-option">
                <div className="interface-option-left">
                  <div className="interface-option-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 5L6 9H2v6h4l5 4V5z"/>
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                    </svg>
                  </div>
                  <div className="interface-option-info">
                    <h4>Interface sounds</h4>
                    <p>App open and close feedback</p>
                  </div>
                </div>
                <div
                  className={`toggle-switch ${interfaceSounds ? 'active' : ''}`}
                  onClick={() => setInterfaceSounds(!interfaceSounds)}
                >
                  <div className="toggle-switch-handle"></div>
                </div>
              </div>

              {/* Dock Density */}
              <div className="interface-option">
                <div className="interface-option-left">
                  <div className="interface-option-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <line x1="9" y1="3" x2="9" y2="21"/>
                      <line x1="15" y1="3" x2="15" y2="21"/>
                    </svg>
                  </div>
                  <div className="interface-option-info">
                    <h4>Dock density</h4>
                    <p>Icon spacing on desktop</p>
                  </div>
                </div>
                <div className="button-group">
                  <button
                    className={`button-group-option ${dockDensity === 'compact' ? 'active' : ''}`}
                    onClick={() => handleDockDensityChange('compact')}
                  >
                    Compact
                  </button>
                  <button
                    className={`button-group-option ${dockDensity === 'comfortable' ? 'active' : ''}`}
                    onClick={() => handleDockDensityChange('comfortable')}
                  >
                    Comfortable
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
