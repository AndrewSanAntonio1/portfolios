import React, { useEffect } from 'react'
import './WelcomeScreen.css'

function WelcomeScreen({ onSkip }) {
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
    <div className="welcome-container">
      <div className="animated-background">
        <div className="blur-circle circle-1"></div>
        <div className="blur-circle circle-2"></div>
        <div className="blur-circle circle-3"></div>
      </div>
      
      <div className="welcome-content">
        {/* Logo Section - Same as loader */}
        <div className="welcome-logo-container">
          <div className="welcome-logo-box">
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
            <h1 className="welcome-logo-text">IRONCLAD</h1>
            
            {/* Subtitle */}
            <div className="welcome-logo-subtitle">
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

        {/* Welcome Text */}
        <div className="welcome-text-container">
          <h2 className="welcome-text-line1">Welcome to</h2>
          <h2 className="welcome-text-line2">Ironclad</h2>
        </div>
      </div>

      {/* Skip Message */}
      <div className="skip-message">
        Click or press any key to skip
      </div>
    </div>
  )
}

export default WelcomeScreen
