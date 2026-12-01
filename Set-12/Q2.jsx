import React, { Component } from "react";

// Functional component
function QuestionCard({ question, options, answer, check }) {
  return (
    <div>
      <h3>{question}</h3>
      {options.map((op, i) => (
        <button key={i} onClick={() => check(op, answer)}>
          {op}
        </button>
      ))}
    </div>
  );
}

// Stateless component
function Result({ score, total }) {
  return <h2>{`Your Score: ${score}/${total}`}</h2>;
}

// Class component
class QuizController extends Component {
  state = {
    index: 0,
    score: 0,
    finished: false
  };
  questions = [
    {
      q: "What is HTML?",
      options: ["Markup Language", "Programming Language"],
      a: "Markup Language"
    },
    {
      q: "Which is used for styling?",
      options: ["CSS", "Java"],
      a: "CSS"
    }
  ];

  check = (op, answer) => {
    let score = this.state.score + (op === answer ? 1 : 0);
    let index = this.state.index + 1;

    this.setState({
      score,
      index,
      finished: index === this.questions.length
    });
  };

  render() {
    const { index, score, finished } = this.state;
    const q = this.questions[index];

    return finished ? (
      <Result score={score} total={this.questions.length} />
    ) : (
      <QuestionCard
        question={q.q}
        options={q.options}
        answer={q.a}
        check={this.check}
      />
    );
  }
}

export default function App() {
  return (
    <div>
      <h2>Online Quiz</h2>
      <QuizController />
    </div>
  );
}
