import React from "react";

const CATEGORIES = [
  {
    name: "Web Development",
    icon: "💻",
    description: "HTML, CSS, JS, and React mechanics"
  },
  {
    name: "Space & Astronomy",
    icon: "🚀",
    description: "Cosmic trivia, planets, and astronomy facts"
  },
  {
    name: "General Science",
    icon: "🧬",
    description: "Physics, biology, and chemistry concepts"
  }
];

const DIFFICULTIES = ["easy", "medium", "hard"];

export default function QuizHome({
  selectedCategory,
  setSelectedCategory,
  selectedDifficulty,
  setSelectedDifficulty,
  onStartQuiz
}) {
  return (
    <div className="panel">
      <h1 className="home-title">
        Test Your <span>Knowledge</span>
      </h1>
      <p className="home-subtitle">
        Choose a category and difficulty level to begin your learning quest.
      </p>

      {/* Categories Choice */}
      <div className="selection-group">
        <h2 className="section-label">1. Choose Category</h2>
        <div className="grid-categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              className={`category-card ${
                selectedCategory === cat.name ? "selected" : ""
              }`}
              onClick={() => setSelectedCategory(cat.name)}
            >
              <span className="icon">{cat.icon}</span>
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty Choice */}
      <div className="selection-group">
        <h2 className="section-label">2. Select Difficulty</h2>
        <div className="difficulty-selector">
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              className={`difficulty-btn ${
                selectedDifficulty === diff ? "selected" : ""
              }`}
              onClick={() => setSelectedDifficulty(diff)}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Start Button */}
      <button className="btn-primary" onClick={onStartQuiz}>
        Start Quiz ⚡
      </button>
    </div>
  );
}
