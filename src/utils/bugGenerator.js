import bugsData from '../data/bugs.json'

export function getRandomLevel() {
  const levels = bugsData.levels
  return levels[Math.floor(Math.random() * levels.length)]
}

export function getRandomBugs(level, count = 4) {
  const all = [...level.bugs.visual, ...level.bugs.functional]
  const shuffled = all.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

export function isBuggedElement(elementId, activeBugs) {
  return activeBugs.find(bug => bug.element === elementId) || null
}