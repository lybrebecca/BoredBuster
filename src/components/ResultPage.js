
import React, { useState, useEffect } from 'react';

function ResultPage({ item, onDone, onSkip, onPickAgain, onBack }) {
  const [feedback, setFeedback] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const handleDone = () => {
    onDone();
    setFeedback({ emoji: '👍', text: 'Great! Recorded.' });
    setTimeout(() => setFeedback(null), 1500);
  };

  const handleSkip = () => {
    onSkip();
    setFeedback({ emoji: '👌', text: 'Okay, next time!' });
    setTimeout(() => setFeedback(null), 1500);
  };

  return (
    <div className="result-page">
      <button className="back-button" onClick={onBack}>
        ← Back
      </button>

      <div className={`result-container ${isVisible ? 'visible' : ''}`}>
        <h2 className="result-title">✨ Your Task</h2>
        <p className="result-category">{item.listName}</p>

        {feedback ? (
          <div className="feedback-card">
            <div className="feedback-emoji">{feedback.emoji}</div>
            <div className="feedback-text">{feedback.text}</div>
          </div>
        ) : (
          <>
            <div className="result-card">
              <div className="result-item-text">{item.text}</div>
              <div className="result-stats">
                <div className="stat">
                  <span className="stat-label">Completed</span>
                  <span className="stat-value">{item.doneCount} times</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Skipped</span>
                  <span className="stat-value">{item.skipCount} times</span>
                </div>
              </div>
            </div>

            <div className="result-actions">
              <button className="action-button done-button" onClick={handleDone}>
                👍 Will do it now!
              </button>
              <button className="action-button skip-button" onClick={handleSkip}>
                👌 Nah next time
              </button>
            </div>

            <button className="pick-again-button" onClick={onPickAgain}>
              🎲 Pick Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ResultPage;