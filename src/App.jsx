import { useState, useEffect } from 'react'
import { getRandomLevel, getRandomBugs } from './utils/bugGenerator'
import HUD from './components/HUD'
import GameScreen from './components/GameScreen'
import SignupScreen from './components/SignupScreen'
import DashboardScreen from './components/DashboardScreen'
import ResultsScreen from './components/ResultsScreen'
import InstructionScreen from './components/InstructionScreen'

const TIMER_DURATION = 60
const BUGS_PER_ROUND = 4
const POINTS_CORRECT = 100
const PENALTY_WRONG = 25

function App() {
  const [screen, setScreen] = useState('instructions')
  const [activeLevel, setActiveLevel] = useState(null)
  const [activeBugs, setActiveBugs] = useState([])
  const [foundBugs, setFoundBugs] = useState([])
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION)
  const [gameOver, setGameOver] = useState(false)
  const [mode, setMode] = useState('browse')

  useEffect(() => {
    if (screen !== 'game' || gameOver) return
    if (timeLeft <= 0) { setGameOver(true); return }
    const t = setTimeout(() => setTimeLeft(t => t - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft, gameOver, screen])

  function startRound() {
    const level = getRandomLevel()
    setActiveLevel(level)
    setActiveBugs(getRandomBugs(level, BUGS_PER_ROUND))
    setFoundBugs([])
    setScore(0)
    setTimeLeft(TIMER_DURATION)
    setGameOver(false)
    setMode('browse')
    setScreen('game')
  }

  function handleCorrect(bug) {
  if (foundBugs.find(b => b.id === bug.id)) return
  const newFound = [...foundBugs, bug]
  setFoundBugs(newFound)
  setScore(prev => prev + POINTS_CORRECT)
  setMode('browse')
  if (newFound.length === BUGS_PER_ROUND) {
    setTimeout(() => setGameOver(true), 800)
  }
  }

  function handleWrong() {
    setScore(prev => Math.max(0, prev - PENALTY_WRONG))
    setMode('browse')
  }

  const missedBugs = activeBugs.filter(b => !foundBugs.find(f => f.id === b.id))

  if (screen === 'instructions') {
    return <InstructionScreen onStart={startRound} />
  }

  if (gameOver) {
    return <ResultsScreen score={score} found={foundBugs} missed={missedBugs} total={BUGS_PER_ROUND} onRestart={startRound} />
  }

  const levelProps = { activeBugs, onCorrect: handleCorrect, onWrong: handleWrong, mode }

  return (
    <>
      <HUD
        score={score} timeLeft={timeLeft}
        found={foundBugs.length} total={BUGS_PER_ROUND}
        levelName={activeLevel?.name}
        mode={mode}
        onToggleMode={() => setMode(m => m === 'browse' ? 'report' : 'browse')}
      />
      {activeLevel?.id === 'login' && <GameScreen {...levelProps} />}
      {activeLevel?.id === 'signup' && <SignupScreen {...levelProps} />}
      {activeLevel?.id === 'dashboard' && <DashboardScreen {...levelProps} />}
    </>
  )
}

export default App