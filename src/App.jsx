import { useState } from 'react'
import './App.css'

function App() {
  const [showAnalyser, setShowAnalyser] = useState(true)
  const [text, setText] = useState('')

  // Word count & Character count calculation
  const trimmedText = text.trim()
  const wordsCount = trimmedText === '' ? 0 : trimmedText.split(/\s+/).length
  const charactersCount = text.length

  return (
    <div className="page-container">
      <div className="content-box">
        {/* Main Header */}
        <h1 className="title">Student Profile</h1>

        {/* Toggle Button */}
        <button
          type="button"
          className="toggle-button"
          onClick={() => setShowAnalyser((prev) => !prev)}
        >
          Text Analyser
        </button>

        {/* Conditionally Show/Hide Text Analyser */}
        {showAnalyser && (
          <div className="analyser-card">
            <h2 className="analyser-title">Text Analyser</h2>

            <textarea
              className="text-input"
              placeholder="Enter your text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
            />

            <div className="counter-details">
              <p>Words: {wordsCount}</p>
              <p>Characters: {charactersCount}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
