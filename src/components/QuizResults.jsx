import React from "react";

export default function QuizResults({
  questions,
  answersLog,
  onReset
}) {
  const totalQuestions = questions.length;
  
  // Calculate score details
  const correctCount = answersLog.filter((ans) => ans.isCorrect).length;
  const incorrectCount = totalQuestions - correctCount;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  // SVG Circular progress dimensions
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scorePercent / 100) * circumference;

  // Grade messages
  const getFeedback = () => {
    if (scorePercent === 100) return { title: "Perfect Score! 🎉", desc: "Wow! You got every single question correct. You're a certified genius!" };
    if (scorePercent >= 80) return { title: "Outstanding! 🌟", desc: "Fantastic job! You have a very strong command of this topic." };
    if (scorePercent >= 50) return { title: "Good Job! 👍", desc: "Well done! You passed the quiz. Keep practicing to reach a perfect score." };
    return { title: "Keep Learning! 📚", desc: "Don't give up! Review the explanation below and try again to improve your score." };
  };

  const feedback = getFeedback();

  return (
    <div className="panel results-container">
      {/* Animated Circular Progress Indicator */}
      <div className="score-radial">
        <svg className="radial-svg" viewBox="0 0 160 160">
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--secondary)" />
            </linearGradient>
          </defs>
          <circle className="radial-bg" cx="80" cy="80" r={radius} />
          <circle
            className="radial-progress"
            cx="80"
            cy="80"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <div className="score-text">
          <span className="score-number">{correctCount}/{totalQuestions}</span>
          <span className="score-percent">{scorePercent}% Score</span>
        </div>
      </div>

      {/* Congratulations / Feedback Banner */}
      <h2 className="results-badge">{feedback.title}</h2>
      <p className="results-desc">{feedback.desc}</p>

      {/* Stats Summary Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-val correct">{correctCount}</div>
          <div className="stat-lbl">Correct</div>
        </div>
        <div className="stat-card">
          <div className="stat-val incorrect">{incorrectCount}</div>
          <div className="stat-lbl">Incorrect</div>
        </div>
        <div className="stat-card">
          <div className="stat-val time">100%</div>
          <div className="stat-lbl">Completed</div>
        </div>
      </div>

      {/* Navigation Options */}
      <div className="action-buttons">
        <button className="btn-primary" onClick={onReset}>
          Try Again 🔄
        </button>
      </div>

      {/* Detailed Question Review Breakdown */}
      <div className="review-section">
        <h3 className="review-title">Detailed Review</h3>
        {answersLog.map((log, idx) => {
          const isUserCorrect = log.isCorrect;
          const userSelectionName =
            log.selectedIdx !== null
              ? log.question.options[log.selectedIdx]
              : "Timed Out";

          const correctSelectionName =
            log.question.options[log.question.answerIndex];

          return (
            <div key={idx} className="review-item">
              <h4 className="review-question">
                {idx + 1}. {log.question.question}
              </h4>
              
              <div className="review-answers">
                <div
                  className={`review-ans-row ${
                    isUserCorrect ? "correct-row" : "incorrect-row"
                  }`}
                >
                  <span className="review-label">Your Answer:</span>
                  <span className="review-value">
                    {userSelectionName} {isUserCorrect ? "✓" : "✗"}
                  </span>
                </div>

                {!isUserCorrect && (
                  <div className="review-ans-row correct-row">
                    <span className="review-label">Correct Answer:</span>
                    <span className="review-value">{correctSelectionName}</span>
                  </div>
                )}
              </div>

              {/* Explanation block */}
              <div className="explanation-box" style={{ marginTop: "12px", marginBottom: "0" }}>
                <div className="explanation-title" style={{ fontSize: "0.85rem" }}>
                  Explanation
                </div>
                <p className="explanation-text" style={{ fontSize: "0.85rem" }}>
                  {log.question.explanation}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
