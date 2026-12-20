// Recipe times are stored as whole minutes; this turns them into "1 hr 15 min".
export function formatDuration(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (hours === 0) return `${minutes} min`
  if (minutes === 0) return `${hours} hr`
  return `${hours} hr ${minutes} min`
}

// The database will store easy / medium / hard. The design calls "hard" a Weekend Project.
const difficultyLabels = { easy: 'Easy', medium: 'Medium', hard: 'Weekend Project' }

export function formatDifficulty(difficulty) {
  return difficultyLabels[difficulty] ?? difficulty
}

export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}