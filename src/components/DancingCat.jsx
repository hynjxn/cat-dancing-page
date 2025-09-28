import { useState, useEffect, useCallback } from 'react'
import catSvg from '../assets/images/cat.svg'
import '../styles/DancingCat.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [danceCount, setDanceCount] = useState(0)

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => {
      if (!prev) {
        setDanceCount(count => count + 1)
      }
      return !prev
    })
  }, [])

  const handleKeyDown = useCallback((event) => {
    if (event.code === 'Space' || event.code === 'Enter') {
      event.preventDefault()
      toggleAnimation()
    }
  }, [toggleAnimation])

  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if (event.code === 'Space' && !event.target.matches('input, textarea, button')) {
        event.preventDefault()
        toggleAnimation()
      }
    }

    document.addEventListener('keydown', handleGlobalKeyDown)
    return () => document.removeEventListener('keydown', handleGlobalKeyDown)
  }, [toggleAnimation])

  return (
    <div className="dancing-cat-container">
      <div className="cat-status">
        <p className="dance-counter">
          춤춘 횟수: <span className="count-number">{danceCount}</span>번 🎵
        </p>
      </div>

      <div
        className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}
        onClick={toggleAnimation}
        role="button"
        tabIndex="0"
        onKeyDown={handleKeyDown}
        aria-label={`고양이 ${isAnimating ? '춤추는 중' : '정지 상태'}. 클릭하거나 스페이스바를 눌러 ${isAnimating ? '정지' : '춤추기'}`}
      >
        <img
          src={catSvg}
          alt={`${isAnimating ? '춤추고 있는' : '정지해 있는'} 귀여운 고양이`}
          className="cat-image"
        />
        {isAnimating && (
          <div className="dance-effects">
            <span className="music-note note-1">♪</span>
            <span className="music-note note-2">♫</span>
            <span className="music-note note-3">♪</span>
            <span className="music-note note-4">♫</span>
          </div>
        )}
      </div>

      <div className="controls">
        <button
          className="control-button primary"
          onClick={toggleAnimation}
          onKeyDown={handleKeyDown}
          aria-label={`고양이 ${isAnimating ? '정지시키기' : '춤추게 하기'}`}
        >
          {isAnimating ? '정지 ⏸️' : '춤추기 💃'}
        </button>

        <button
          className="control-button secondary"
          onClick={() => {
            setIsAnimating(false)
            setDanceCount(0)
          }}
          aria-label="춤 횟수 초기화"
        >
          초기화 🔄
        </button>
      </div>

      <div className="instructions">
        <p>💡 스페이스바를 눌러도 조작할 수 있어요!</p>
      </div>
    </div>
  )
}

export default DancingCat