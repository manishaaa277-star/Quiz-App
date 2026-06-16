import React, { useState } from "react";
import ThemeToggle from "./components/ThemeToggle";
import QuizHome from "./components/QuizHome";
import QuizActive from "./components/QuizActive";
import QuizResults from "./components/QuizResults";
import { questionsData } from "./data/questions";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("Web Development");
  const [selectedDifficulty, setSelectedDifficulty] = useState("easy");
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [answersLog, setAnswersLog] = useState([]);

  // Handles filtering and switching to active quiz screen
  const handleStartQuiz = () => {
    const filtered = questionsData.filter(
      (q) =>
        q.category === selectedCategory && q.difficulty === selectedDifficulty
    );
    
    // In case no questions match, fallback to the entire category
    if (filtered.length === 0) {
      const categoryOnly = questionsData.filter(
        (q) => q.category === selectedCategory
      );
      setActiveQuestions(categoryOnly);
    } else {
      setActiveQuestions(filtered);
    }

    setAnswersLog([]);
    setScreen("quiz");
  };

  // Logs each answer event (correct/incorrect/timeout)
  const handleLogAnswer = (index, question, selectedIdx, isCorrect) => {
    setAnswersLog((prev) => {
      const updated = [...prev];
      updated[index] = { question, selectedIdx, isCorrect };
      return updated;
    });
  };

  const handleFinishQuiz = () => {
    setScreen("results");
  };

  const handleReset = () => {
    setScreen("home");
    setAnswersLog([]);
    setActiveQuestions([]);
  };

  return (
    <div className="app-container">
      {/* Top Header Row with Logo and Theme Toggle */}
      <header className="app-header">
        <div className="logo-section">
          <div className="logo-icon">Q</div>
          <span className="logo-text">QuizQuest</span>
        </div>
        <ThemeToggle />
      </header>

      {/* Screen Router */}
      {screen === "home" && (
        <QuizHome
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedDifficulty={selectedDifficulty}
          setSelectedDifficulty={setSelectedDifficulty}
          onStartQuiz={handleStartQuiz}
        />
      )}

      {screen === "quiz" && (
        <QuizActive
          questions={activeQuestions}
          onFinishQuiz={handleFinishQuiz}
          onLogAnswer={handleLogAnswer}
        />
      )}

      {screen === "results" && (
        <QuizResults
          questions={activeQuestions}
          answersLog={answersLog}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
