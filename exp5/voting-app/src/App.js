import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [candidates, setCandidates] = useState([
    { id: 1, name: 'Tushar', votes: 0, color: '#4facfe' },
    { id: 2, name: 'Aaryan', votes: 0, color: '#f093fb' },
    { id: 3, name: 'Nikhil', votes: 0, color: '#43e97b' },
    { id: 4, name: 'Shubham', votes: 0, color: '#fa709a' },
  ]);

  const totalVotes = candidates.reduce((sum, candidate) => sum + candidate.votes, 0);

  const handleVote = (id) => {
    setCandidates((prevCandidates) =>
      prevCandidates.map((candidate) =>
        candidate.id === id ? { ...candidate, votes: candidate.votes + 1 } : candidate
      )
    );
  };

  const calculatePercentage = (votes) => {
    if (totalVotes === 0) return 0;
    return ((votes / totalVotes) * 100).toFixed(1);
  };

  const sortedCandidates = [...candidates].sort((a, b) => b.votes - a.votes);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Live Election Dashboard</h1>
        <p>Total Votes Cast: <strong>{totalVotes}</strong></p>
      </header>

      <div className="main-content">
        <section className="voting-section">
          <h2>Cast Your Vote</h2>
          <div className="candidate-grid">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="candidate-card">
                <h3>{candidate.name}</h3>
                <button 
                  className="vote-btn" 
                  onClick={() => handleVote(candidate.id)}
                  style={{ backgroundColor: candidate.color }}
                >
                  Vote for {candidate.name.split(' ')[0]}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="results-section">
          <h2>Live Results</h2>
          <div className="results-container">
            {sortedCandidates.map((candidate) => {
              const percentage = calculatePercentage(candidate.votes);
              return (
                <div key={`result-${candidate.id}`} className="result-item">
                  <div className="result-info">
                    <span className="result-name">{candidate.name}</span>
                    <span className="result-stats">
                      {candidate.votes} votes ({percentage}%)
                    </span>
                  </div>
                  <div className="progress-bar-bg">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: candidate.color,
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;