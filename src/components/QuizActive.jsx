import React, { useState, useEffect, useRef } from "react";

export default function QuizActive({
  questions,
  onFinishQuiz,
  onLogAnswer
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [timer, setTimer] = useState(20);
  const [isLocked, setIsLocked] = useState(false);
  const timerRef = useRef(null);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  // Start countdown timer when question changes
  useEffect(() => {
    setTimer(20);
    setIsLocked(false);
    setSelectedIdx(null);

    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentIndex]);

  const handleTimeOut = () => {
    setIsLocked(true);
    // Log as timed out / incorrect
    onLogAnswer(currentIndex, currentQuestion, null, false);
  };

  const handleOptionClick = (optionIdx) => {
    if (isLocked) return;

    // Clear interval immediately
    clearInterval(timerRef.current);
    setSelectedIdx(optionIdx);
    setIsLocked(true);

    const isCorrect = optionIdx === currentQuestion.answerIndex;
    onLogAnswer(currentIndex, currentQuestion, optionIdx, isCorrect);
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onFinishQuiz();
    }
  };

  // Determine classes for options during review/results preview
  const getOptionClass = (idx) => {
    if (!isLocked) return "";
    
    // Correct option is always highlighted green once answered/locked
    if (idx === currentQuestion.answerIndex) {
      return "correct";
    }
    
    // User picked this incorrect option, make it red
    if (selectedIdx === idx && idx !== currentQuestion.answerIndex) {
      return "incorrect";
    }

    return "";
  };

  // Calculate progress percentage
  const progressPercent = ((currentIndex) / totalQuestions) * 100;

  return (
    <div className="panel">
      {/* Upper Status Row */}
      <div className="quiz-header">
        <span className="category-tag">{currentQuestion.category}</span>
        <div className={`timer-pill ${timer <= 5 ? "warning" : ""}`}>
          ⏱️ {timer}s
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="selection-group">
        <span className="section-label">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        <h2 className="question-text">{currentQuestion.question}</h2>
      </div>

      {/* Option Cards */}
      <div className="options-list">
        {currentQuestion.options.map((option, idx) => {
          const optionLetters = ["A", "B", "C", "D"];
          return (
            <button
              key={idx}
              className={`option-card ${getOptionClass(idx)}`}
              onClick={() => handleOptionClick(idx)}
              disabled={isLocked}
            >
              <span>{option}</span>
              <span className="option-badge">{optionLetters[idx]}</span>
            </button>
          );
        })}
      </div>

      {/* Show explanation details if locked (either answered or timed out) */}
      {isLocked && (
        <div className="explanation-box">
          <div className="explanation-title">
            {selectedIdx === null
              ? "⏰ Time's Up!"
              : selectedIdx === currentQuestion.answerIndex
              ? "🎉 Correct Answer!"
              : "❌ Incorrect Answer"}
          </div>
          <p className="explanation-text">{currentQuestion.explanation}</p>
        </div>
      )}

      {/* Next Button */}
      {isLocked && (
        <button className="btn-primary" onClick={handleNext}>
          {currentIndex + 1 === totalQuestions ? "See Results 🏆" : "Next Question ➡️"}
        </button>
      )}
    </div>
  );
}
