import React, { useState } from 'react';
import { findMultiCityTour } from '../utils/api';
import './MultiCityPlanner.css';

function MultiCityPlanner({ states, onTourFound }) {
  const [selectedCities, setSelectedCities] = useState([]);
  const [startCity, setStartCity] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCityToggle = (state) => {
    if (selectedCities.includes(state)) {
      setSelectedCities(selectedCities.filter(s => s !== state));
    } else {
      setSelectedCities([...selectedCities, state]);
    }
  };

  const handleFindTour = async () => {
    if (selectedCities.length < 2) {
      alert('Please select at least 2 cities');
      return;
    }

    setLoading(true);
    try {
      const tourResult = await findMultiCityTour(selectedCities, startCity || null);
      setResult(tourResult);
      onTourFound(tourResult);
    } catch (error) {
      console.error('Error finding tour:', error);
      alert('Error finding tour');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="multi-city-planner">
      <h2>🌍 Multi-City Tour Planner (TSP)</h2>
      <p className="description">
        Select multiple cities to visit, and we'll find the optimal tour using Dynamic Programming
      </p>

      <div className="planner-container">
        <div className="city-selection">
          <h3>Select Cities to Visit:</h3>
          <div className="cities-grid">
            {states.map(state => (
              <div 
                key={state}
                className={`city-card ${selectedCities.includes(state) ? 'selected' : ''}`}
                onClick={() => handleCityToggle(state)}
              >
                <span className="checkbox">
                  {selectedCities.includes(state) ? '✓' : ''}
                </span>
                <span className="city-name">{state}</span>
              </div>
            ))}
          </div>

          <div className="selected-count">
            Selected: {selectedCities.length} cities
          </div>
        </div>

        <div className="tour-options">
          <div className="input-field">
            <label>Start City (Optional):</label>
            <select 
              value={startCity} 
              onChange={(e) => setStartCity(e.target.value)}
            >
              <option value="">Auto (Best Start Point)</option>
              {selectedCities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <button 
            className="optimize-btn" 
            onClick={handleFindTour}
            disabled={loading || selectedCities.length < 2}
          >
            {loading ? 'Optimizing Tour...' : 'Optimize Tour'}
          </button>
        </div>
      </div>

      {result && (
        <div className="tour-result">
          <h3>✅ Optimal Tour Found!</h3>
          <div className="result-stats">
            <div className="stat">
              <span className="stat-label">Algorithm:</span>
              <span className="stat-value">TSP with DP</span>
            </div>
            <div className="stat">
              <span className="stat-label">Total Distance:</span>
              <span className="stat-value">{Math.round(result.distance)} km</span>
            </div>
            <div className="stat">
              <span className="stat-label">Cities Visited:</span>
              <span className="stat-value">{result.tour.length}</span>
            </div>
          </div>

          <div className="tour-path">
            <h4>Tour Route:</h4>
            <div className="tour-chain">
              {result.tour.map((city, index) => (
                <React.Fragment key={index}>
                  <div className="tour-node">
                    <span className="tour-number">{index + 1}</span>
                    <span className="tour-city">{city}</span>
                  </div>
                  {index < result.tour.length - 1 && (
                    <span className="tour-arrow">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {result.segments && result.segments.length > 0 && (
            <div className="tour-segments">
              <h4>Tour Segments:</h4>
              <table>
                <thead>
                  <tr>
                    <th>Segment</th>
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
          )}
        </div>
      )}
    </div>
  );
}

export default MultiCityPlanner;