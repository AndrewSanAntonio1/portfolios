import React, { useState, useEffect } from 'react'
import Loader from './components/Loader'
import WelcomeScreen from './components/WelcomeScreen'
import MacBookPortfolio from './components/MacBookPortfolio'
import './App.css'

function App() {
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [showWelcome, setShowWelcome] = useState(false)
  const [showMain, setShowMain] = useState(false)

  const handleSkipLoader = () => {
    setLoadingProgress(100)
    setShowWelcome(true)
  }

  const handleSkipWelcome = () => {
    setShowMain(true)
  }

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setShowWelcome(true)
          return 100
        }
        return prev + 1
      })
    }, 30) // Adjust speed here (30ms = ~3 seconds total)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (showWelcome) {
      // After 5 seconds, transition to main content
      const timer = setTimeout(() => {
        setShowMain(true)
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [showWelcome])

  return (
    <div className="app">
      {!showWelcome && <Loader progress={loadingProgress} onSkip={handleSkipLoader} />}
      {showWelcome && !showMain && <WelcomeScreen onSkip={handleSkipWelcome} />}
      {showMain && <MacBookPortfolio />}
    </div>
  )
}

export default App
