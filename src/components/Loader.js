import React, { useEffect } from 'react'
import './Loader.css'

function Loader({ progress, onSkip }) {
  const getLoadingMessage = () => {
    if (progress < 18) return 'Initializing project...'
    if (progress < 42) return 'Loading core modules...'
    if (progress < 73) return 'Configuring environment...'
    if (progress < 100) return 'Finalizing setup...'
    return 'System ready.'
  }

  useEffect(() => {
    const handleKeyPress = () => {
      if (onSkip) onSkip()
    }

    const handleClick = () => {
      if (onSkip) onSkip()
    }

    window.addEventListener('keydown', handleKeyPress)
    window.addEventListener('click', handleClick)

    return () => {
      window.removeEventListener('keydown', handleKeyPress)
      window.removeEventListener('click', handleClick)
    }
  }, [onSkip])

  return (
    <div className="loader-container">
      {/* Blue Blurred Background */}
      <div className="loader-background">
        <div className="loader-blur-circle loader-circle-1"></div>
        <div className="loader-blur-circle loader-circle-2"></div>
        <div className="loader-blur-circle loader-circle-3"></div>
      </div>

      <div className="loader-content">
        {/* Logo Section */}
        <div className="logo-container">
          <div className="logo-box">
            {/* Decorative Elements */}
            <div className="logo-decoration">
              <div className="feather-left">
                <div className="petal petal-1"></div>
                <div className="petal petal-2"></div>
                <div className="petal petal-3"></div>
              </div>
              <div className="feather-right">
                <div className="petal-blue petal-b1"></div>
                <div className="petal-blue petal-b2"></div>
                <div className="petal-blue petal-b3"></div>
              </div>
              <div className="ribbon ribbon-1"></div>
              <div className="ribbon ribbon-2"></div>
            </div>
            
            {/* Main Text */}
            <h1 className="logo-text">IRONCLAD</h1>
            
            {/* Subtitle */}
            <div className="logo-subtitle">
              <span className="letter letter-1">P</span>
              <span className="letter letter-2">O</span>
              <span className="letter letter-3">R</span>
              <span className="letter letter-4">T</span>
              <span className="letter letter-5">F</span>
              <span className="letter letter-6">O</span>
              <span className="letter letter-7">L</span>
              <span className="letter letter-8">I</span>
              <span className="letter letter-9">O</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="loader-percentage">
          {progress}%
        </div>
        <div className="loader-bar-container">
          <div 
            className="loader-bar"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading Message */}
        <div className="loading-message">
          {getLoadingMessage()}
        </div>
      </div>

      {/* Skip Message */}
      <div className="skip-message">
        Click or press any key to skip
      </div>
    </div>
  )
}

export default Loader
