import {useState} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

const EmojiGame = props => {
  const {emojisList} = props

  const [score, setScore] = useState(0)
  const [topScore, setTopScore] = useState(0)
  const [clickedEmojis, setClickedEmojis] = useState([])
  const [isGameOver, setIsGameOver] = useState(false)
  const [isWon, setIsWon] = useState(false)

  const shuffledEmojisList = () =>
    [...emojisList].sort(() => Math.random() - 0.5)

  const onClickEmoji = id => {
    if (clickedEmojis.includes(id)) {
      if (score > topScore) {
        setTopScore(score)
      }
      setIsGameOver(true)
      setIsWon(false)
      return
    }

    const newScore = score + 1
    setScore(newScore)
    setClickedEmojis(prev => [...prev, id])

    if (newScore === emojisList.length) {
      setIsGameOver(true)
      setIsWon(true)
      setTopScore(newScore)
    }
  }

  const onPlayAgain = () => {
    setScore(0)
    setClickedEmojis([])
    setIsGameOver(false)
    setIsWon(false)
  }

  return (
    <div className="emoji-game-container">
      {!isGameOver && <NavBar score={score} topScore={topScore} />}

      <div className="game-content">
        {isGameOver ? (
          <WinOrLoseCard
            isWon={isWon}
            score={score}
            onPlayAgain={onPlayAgain}
          />
        ) : (
          <ul className="emoji-list">
            {shuffledEmojisList().map(eachEmoji => (
              <EmojiCard
                key={eachEmoji.id}
                emojiDetails={eachEmoji}
                onClickEmoji={onClickEmoji}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default EmojiGame
