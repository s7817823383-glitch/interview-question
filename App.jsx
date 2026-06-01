import React, { useState } from "react";

export default function App() {
  const quizData = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Preprocessor",
        "Hyper Text Markup Language",
        "Hyper Tool Language",
        "Hidden Text Markup",
      ],
      answer: 1, 
    },
    {
      question: "Which language is used for styling web pages?",
      options: ["HTML", "JQuery", "CSS", "XML"],
      answer: 2,
    },
    {
      question: "What is the capital of India?",
      options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
      answer: 1,
    },
  ];

  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleAnswerClick = (index) => {
    if (selectedOption !== null) return;

    setSelectedOption(index);
    const isCorrect = index === quizData[currentQuiz].answer;

    if (isCorrect) {
      setScore((prev) => ({ ...prev, correct: prev.correct + 1 }));
    } else {
      setScore((prev) => ({ ...prev, wrong: prev.wrong + 1 }));
    }
  };

  const handleNext = () => {
    if (currentQuiz < quizData.length - 1) {
      setCurrentQuiz(currentQuiz + 1);
      setSelectedOption(null);
    } else {
      setShowResult(true); 
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {!showResult ? (
          <>
            <h2 style={styles.question}>
              Q{currentQuiz + 1}. {quizData[currentQuiz].question}
            </h2>
            <div>
              {quizData[currentQuiz].options.map((option, index) => {
                let btnStyle = { ...styles.optionBtn };
                if (selectedOption !== null) {
                  if (index === quizData[currentQuiz].answer) {
                    btnStyle = { ...btnStyle, ...styles.correct };
                  } else if (index === selectedOption) {
                    btnStyle = { ...btnStyle, ...styles.incorrect };
                  }
                }

                return (
                  <button
                    key={index}
                    style={btnStyle}
                    onClick={() => handleAnswerClick(index)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <button style={styles.nextBtn} onClick={handleNext}>
                {currentQuiz === quizData.length - 1 ? "Show Results" : "Next Question"}
              </button>
            )}
          </>
        ) : (
          <div style={styles.resultBox}>
            <h2>Quiz Completed! 🎉</h2>
            <p><strong>Total Questions:</strong> {quizData.length}</p>
            <p style={{ color: "green" }}><strong>Correct Answers:</strong> {score.correct}</p>
            <p style={{ color: "red" }}><strong>Incorrect Answers:</strong> {score.wrong}</p>
            <h3>
              Final Score: {((score.correct / quizData.length) * 100).toFixed(0)}%
            </h3>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "#f4f7f6", fontFamily: "Arial" },
  card: { backgroundColor: "white", padding: "30px", borderRadius: "10px", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", width: "400px", textAlign: "center" },
  question: { marginBottom: "20px", color: "#333", textAlign: "left" },
  optionBtn: { display: "block", width: "100%", padding: "12px", margin: "10px 0", borderRadius: "5px", border: "2px solid #ddd", background: "white", cursor: "pointer", fontSize: "16px", textAlign: "left" },
  correct: { backgroundColor: "#28a745", color: "white", borderColor: "#28a745" },
  incorrect: { backgroundColor: "#dc3545", color: "white", borderColor: "#dc3545" },
  nextBtn: { marginTop: "20px", padding: "10px 20px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "16px" },
  resultBox: { textAlign: "left", lineHeight: "1.6" }
};
