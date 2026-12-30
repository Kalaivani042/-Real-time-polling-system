
import React, { useState } from "react";
import "./Polling.css";

function Polling() {
  const [selectedOption, setSelectedOption] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [votes, setVotes] = useState({
    HTML: 5,
    CSS: 3,
    JavaScript: 7,
    React: 4
  });

  const options = ["HTML", "CSS", "JavaScript", "React"];

  const totalVotes = Object.values(votes).reduce(
    (total, vote) => total + vote,
    0
  );

  const handleVote = () => {
    if (selectedOption === "") {
      alert("Please select an option!");
      return;
    }

    setVotes((prevVotes) => ({
      ...prevVotes,
      [selectedOption]: prevVotes[selectedOption] + 1
    }));

    setSubmitted(true);
  };

  const resetPoll = () => {
    setSelectedOption("");
    setSubmitted(false);
  };

  return (
    <div className="poll-container">
      <div className="poll-card">

        <h1>Classroom Live Poll</h1>
        <p className="subtitle">
          Interactive Student Voting System
        </p>

        <div className="question-box">
          <h2>Which technology do you like the most?</h2>
          <p>Select your favourite technology and submit your vote.</p>
        </div>

        {!submitted && (
          <div className="poll-options">
            {options.map((option) => (
              <label
                key={option}
                className={
                  selectedOption === option
                    ? "poll-option active"
                    : "poll-option"
                }
              >
                <input
                  type="radio"
                  name="poll"
                  value={option}
                  checked={selectedOption === option}
                  onChange={(e) =>
                    setSelectedOption(e.target.value)
                  }
                />
                {option}
              </label>
            ))}

            <button
              className="vote-btn"
              onClick={handleVote}
            >
              Submit Vote
            </button>
          </div>
        )}

        {submitted && (
          <div className="results-section">
            <h2>Poll Results</h2>

            {options.map((option) => {
              const percentage =
                totalVotes === 0
                  ? 0
                  : (votes[option] / totalVotes) * 100;

              return (
                <div className="result-item" key={option}>
                  <div className="result-heading">
                    <span>{option}</span>
                    <span>
                      {votes[option]} votes ({percentage.toFixed(1)}%)
                    </span>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}

            <h3>Total Votes: {totalVotes}</h3>

            <button
              className="vote-btn"
              onClick={resetPoll}
            >
              Vote Again
            </button>
          </div>
        )}

        <div className="poll-footer">
          Total Participants: {totalVotes}
        </div>

      </div>
    </div>
  );
}

export default Polling;
