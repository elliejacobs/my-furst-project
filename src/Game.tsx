import { useState, useEffect } from 'react'
import './Game.css'

// Game component - A fun firefighter game for kids!
function Game() {
  // Game state - tracks fires, score, and game status
  const [fires, setFires] = useState<Array<{ id: number; x: number; y: number; size: number }>>([])
  const [score, setScore] = useState(0)
  const [gameActive, setGameActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30) // 30 second rounds
  const [level, setLevel] = useState(1)
  // Fire truck position (in pixels, relative to game area)
  const [truckPosition, setTruckPosition] = useState({ x: 50, y: 50 }) // Start in center

  // Start a new game
  const startGame = () => {
    setGameActive(true)
    setScore(0)
    setTimeLeft(30)
    setLevel(1)
    setFires([])
    // Reset truck to center-bottom position
    setTruckPosition({ x: 50, y: 85 }) // Center horizontally, near bottom
    // Create initial fires
    createNewFires(3)
  }

  // Create new fires at random positions
  const createNewFires = (count: number) => {
    const newFires: Array<{ id: number; x: number; y: number; size: number }> = []
    for (let i = 0; i < count; i++) {
      newFires.push({
        id: Date.now() + i,
        x: Math.random() * 80 + 10, // Random position (10-90%)
        y: Math.random() * 60 + 20, // Random position (20-80%)
        size: Math.random() * 20 + 30, // Random size (30-50px)
      })
    }
    setFires((prev) => [...prev, ...newFires])
  }

  // Move truck with arrow keys
  const moveTruck = (direction: 'up' | 'down' | 'left' | 'right') => {
    if (!gameActive) return
    
    setTruckPosition((prev) => {
      let newX = prev.x
      let newY = prev.y
      const moveSpeed = 2 // Movement speed in percentage
      
      switch (direction) {
        case 'left':
          newX = Math.max(5, prev.x - moveSpeed) // Don't go off left edge
          break
        case 'right':
          newX = Math.min(95, prev.x + moveSpeed) // Don't go off right edge
          break
        case 'up':
          newY = Math.max(10, prev.y - moveSpeed) // Don't go off top edge
          break
        case 'down':
          newY = Math.min(90, prev.y + moveSpeed) // Don't go off bottom edge
          break
      }
      
      return { x: newX, y: newY }
    })
  }

  // Check for collision between truck and fires (called after position updates)
  useEffect(() => {
    if (!gameActive || fires.length === 0) return

    // Game area dimensions (matching CSS)
    const gameAreaWidth = 900
    const gameAreaHeight = 500
    const truckSize = 60 // Approximate truck size in pixels

    setFires((prevFires) => {
      const caughtFires: number[] = []
      const remainingFires = prevFires.filter((fire) => {
        // Convert percentage positions to pixels
        const fireCenterX = (fire.x / 100) * gameAreaWidth
        const fireCenterY = (fire.y / 100) * gameAreaHeight
        const truckCenterX = (truckPosition.x / 100) * gameAreaWidth
        const truckCenterY = (truckPosition.y / 100) * gameAreaHeight
        
        // Calculate distance between centers
        const distance = Math.sqrt(
          Math.pow(fireCenterX - truckCenterX, 2) + 
          Math.pow(fireCenterY - truckCenterY, 2)
        )
        
        // If truck is close enough to fire, it's caught!
        const collisionDistance = (truckSize / 2) + (fire.size / 2) + 10 // +10 for easier collision
        
        if (distance < collisionDistance) {
          caughtFires.push(fire.id)
          return false // Remove this fire
        }
        return true // Keep this fire
      })
      
      // Update score for caught fires
      if (caughtFires.length > 0) {
        setScore((prev) => prev + caughtFires.length * 10)
        // Spawn new fires after catching
        setTimeout(() => {
          createNewFires(caughtFires.length)
        }, 300)
      }
      
      return remainingFires
    })
  }, [truckPosition, gameActive]) // Check collisions whenever truck moves

  // Timer countdown
  useEffect(() => {
    if (!gameActive || timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameActive(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameActive, timeLeft])

  // Spawn new fires periodically
  useEffect(() => {
    if (!gameActive) return

    const spawnInterval = setInterval(() => {
      const fireCount = Math.min(level + 2, 8) // More fires as level increases
      if (fires.length < fireCount) {
        createNewFires(1)
      }
    }, 2000 - level * 200) // Faster spawning at higher levels

    return () => clearInterval(spawnInterval)
  }, [gameActive, level, fires.length])

  // Continuous movement when arrow keys are held down
  useEffect(() => {
    if (!gameActive) return

    const keys: { [key: string]: boolean } = {}
    
    const handleKeyDown = (event: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
        event.preventDefault()
        keys[event.key] = true
      }
    }
    
    const handleKeyUp = (event: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
        keys[event.key] = false
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    
    // Continuous movement loop - smooth movement when key is held
    const movementInterval = setInterval(() => {
      if (keys['ArrowLeft']) moveTruck('left')
      if (keys['ArrowRight']) moveTruck('right')
      if (keys['ArrowUp']) moveTruck('up')
      if (keys['ArrowDown']) moveTruck('down')
    }, 50) // Update position every 50ms for smooth movement
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      clearInterval(movementInterval)
    }
  }, [gameActive])

  return (
    <div className="game-container">
      <div className="game-header">
        <div className="game-title-section">
          <h1 className="game-title">🔥 Firefighter Hero 🔥</h1>
          <p className="game-subtitle">Use arrow keys to move the fire truck and catch the fires!</p>
        </div>
        
        <div className="game-stats">
          <div className="stat-box">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Time</span>
            <span className="stat-value">{timeLeft}s</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Level</span>
            <span className="stat-value">{level}</span>
          </div>
        </div>
      </div>

      {!gameActive ? (
        <div className="game-start-screen">
          <div className="hero-illustration">
            <span className="fire-engine">🚒</span>
            <span className="hero-cape">🦸</span>
          </div>
          <h2>Ready to be my hero</h2>
          <p>Help the firefighters put out all the fires!</p>
          <button className="start-button" onClick={startGame}>
            Start Game
          </button>
          {score > 0 && (
            <div className="final-score">
              <p>Great job! You saved {score / 10} fires! 🎉</p>
            </div>
          )}
        </div>
      ) : (
        <div className="game-play-area">
          {/* Firefighter truck - moves with arrow keys */}
          <div 
            className="fire-truck"
            style={{
              left: `${truckPosition.x}%`,
              top: `${truckPosition.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            🚒
          </div>
          
          {/* Fires that need to be caught by the truck */}
          {fires.map((fire) => (
            <div
              key={fire.id}
              className="fire"
              style={{
                left: `${fire.x}%`,
                top: `${fire.y}%`,
                fontSize: `${fire.size}px`,
              }}
            >
              🔥
            </div>
          ))}
          
          {/* Encouragement messages */}
          {score > 0 && score % 50 === 0 && (
            <div className="encouragement">Awesome! Keep going! ⭐</div>
          )}
        </div>
      )}

      <div className="game-instructions">
        <p>⬅️➡️⬆️⬇️ Use the arrow keys to move the fire truck and catch the fires!</p>
      </div>
    </div>
  )
}

export default Game

