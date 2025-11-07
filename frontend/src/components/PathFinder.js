import React, { useState } from 'react';
import { findShortestPath } from '../utils/api';
import './PathFinder.css';

function PathFinder({ states, onPathFound }) {
  const [startState, setStartState] = useState('');
  const [endState, setEndState] = useState('');
  const [algorithm, setAlgorithm] = useState('dijkstra');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFindPath = async () => {
    if (!startState || !endState) {
      alert('Please select both start and end states');
      return;
    }

    if (startState === endState) {
      alert('Start and end states must be different');
      return;
    }

    setLoading(true);
    try {
      const pathResult = await findShortestPath(startState, endState, algorithm);
      setResult(pathResult);
      onPathFound(pathResult);
    } catch (error) {
      console.error('Error finding path:', error);
      alert('Error finding path');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="path-finder">
      <h2>🎯 Find Shortest Path Between States</h2>
      
      <div className="input-group">
        <div className="input-field">
          <label>Start State:</label>
          <select 
            value={startState} 
            onChange={(e) => setStartState(e.target.value)}
          >
            <option value="">Select Start State</option>
            {states.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        <div className="input-field">
          <label>End State:</label>
          <select 
            value={endState} 
            onChange={(e) => setEndState(e.target.value)}
          >
            <option value="">Select End State</option>
            {states.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        <div className="input-field">
          <label>Algorithm:</label>
          <select 
            value={algorithm} 
            onChange={(e) => setAlgorithm(e.target.value)}
          >
            <option value="dijkstra">Dijkstra's Algorithm</option>
            <option value="bellman-ford">Bellman-Ford Algorithm</option>
          </select>
        </div>
      </div>

      <button 
        className="find-btn" 
        onClick={handleFindPath}
        disabled={loading}
      >
        {loading ? 'Finding Path...' : 'Find Shortest Path'}
      </button>

      {result && (
        <div className="result-container">
          <h3>✅ Route Found!</h3>
          <div className="result-stats">
            <div className="stat">
              <span className="stat-label">Algorithm:</span>
              <span className="stat-value">{result.algorithm}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Total Distance:</span>
              <span className="stat-value">{result.distance} km</span>
            </div>
            <div className="stat">
              <span className="stat-label">Number of States:</span>
              <span className="stat-value">{result.path.length}</span>
            </div>
          </div>

          <div className="path-display">
            <h4>Route:</h4>
            <div className="path-chain">
              {result.path.map((state, index) => (
                <React.Fragment key={index}>
                  <span className="state-node">{state}</span>
                  {index < result.path.length - 1 && (
                    <span className="arrow">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="segments-table">
            <h4>Detailed Route Segments:</h4>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Distance</th>
                </tr>
              </thead>
              <tbody>
                {result.segments.map((segment, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{segment.from}</td>
                    <td>{segment.to}</td>
                    <td>{segment.distance} km</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default PathFinder;