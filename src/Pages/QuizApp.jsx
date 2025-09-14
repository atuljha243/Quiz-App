import React, { useState, useRef } from "react";
import "./QuizApp.css";
import { quizzes } from "../../public/data";

function QuizApp() {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);
  const Option_array = [Option1, Option2, Option3, Option4];

  // Select quiz
  const startQuiz = (quizName) => {
    setSelectedQuiz(quizName);
    setIndex(0);
    setScore(0);
    setResult(false);
    setQuestion(quizzes[quizName][0]);
  };

  const checkAns = (e, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setScore(score + 1);
      } else {
        e.target.classList.add("wrong");
        Option_array[question.ans - 1].current.classList.add("correct");
      }
      setLock(true);
    }
  };

  const nextQuestion = () => {
    if (lock) {
      if (index + 1 < quizzes[selectedQuiz].length) {
        setIndex(index + 1);
        setQuestion(quizzes[selectedQuiz][index + 1]);
        setLock(false);

        // reset option styles
        Option_array.forEach((option) => {
          option.current.classList.remove("correct");
          option.current.classList.remove("wrong");
        });
      } else {
        setResult(true);
      }
    }
  };

  const resetQuiz = () => {
    setSelectedQuiz(null); // go back to quiz list
  };

  return (
    <div className="quiz-container">
      <h1>Quiz App</h1>
      <hr />

      {!selectedQuiz ? (
        // ✅ Quiz selection screen
        <div className="quiz-selection">
          <h2>Select a Quiz</h2>
          <button onClick={() => startQuiz("quiz1")}>Quiz 1</button>
          <button onClick={() => startQuiz("quiz2")}>Quiz 2</button>
        </div>
      ) : result ? (
        // ✅ Result screen
        <>
          <h2>
            You scored {score} out of {quizzes[selectedQuiz].length}
          </h2>
          <button onClick={resetQuiz}>Back to Quizzes</button>
        </>
      ) : (
        // ✅ Quiz screen
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>
          <ul>
            <li ref={Option1} onClick={(e) => checkAns(e, 1)}>
              {question.option1}
            </li>
            <li ref={Option2} onClick={(e) => checkAns(e, 2)}>
              {question.option2}
            </li>
            <li ref={Option3} onClick={(e) => checkAns(e, 3)}>
              {question.option3}
            </li>
            <li ref={Option4} onClick={(e) => checkAns(e, 4)}>
              {question.option4}
            </li>
          </ul>
          <button onClick={nextQuestion}>Next</button>
          <div className="index">
            {index + 1} of {quizzes[selectedQuiz].length} Questions
          </div>
        </>
      )}
    </div>
  );
}

export default QuizApp;
