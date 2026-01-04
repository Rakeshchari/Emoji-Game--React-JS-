import './index.css'

const WinOrLoseCard = props => {
  const {isWon, score, onPlayAgain} = props

  const imageUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const statusText = isWon ? 'You Won' : 'You Lose'
  const scoreText = isWon ? 'Best Score' : 'Score'

  return (
    <div className="result-container">
      <div className="text-section">
        <h1>{statusText}</h1>
        <p>{scoreText}</p>
        <p className="score">`{score}/12`</p>
        <button type="button" onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
      <img src={imageUrl} alt="win or lose" className="result-img" />
    </div>
  )
}

export default WinOrLoseCard
