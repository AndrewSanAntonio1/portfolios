import { useState, useEffect } from 'react'

export const useDraggable = (isMaximized) => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  const handleMouseDown = (e) => {
    // Don't drag if maximized or clicking on control buttons
    if (isMaximized || e.target.closest('.control-btn')) return
    
    setIsDragging(true)
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    })
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, dragStart, position])

  const getWindowStyle = (isMinimized) => {
    if (isMaximized || isMinimized) return {}
    
    return {
      transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`
    }
  }

  return {
    handleMouseDown,
    getWindowStyle
  }
}
