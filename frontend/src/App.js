import React, { useState, useEffect } from 'react';
import './App.css';
import StateGraph from './components/stateGraph.js';
import PathFinder from './components/PathFinder.js';
import MultiCityPlanner from './components/MultiCityPlanner.js';
import RouteVisualization from './components/RouteVisualization.js';
import { getAllStates, getGraphData } from './utils/api';

function App() {
  const [states, setStates] = useState([]);
  const [graphData, setGraphData] = useState(null);
  const [activeTab, setActiveTab] = useState('pathfinder');
  const [selectedPath, setSelectedPath] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const statesData = await getAllStates();
      const graph = await getGraphData();
      setStates(statesData);
      setGraphData(graph);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🗺️ Indian States Travel Itinerary Planner</h1>
        <p>Find optimal routes using Graph Algorithms & Dynamic Programming</p>
      </header>

      <div className="tabs">
        <button 
          className={activeTab === 'pathfinder' ? 'active' : ''}
          onClick={() => setActiveTab('pathfinder')}
        >
          🎯 Path Finder
        </button>
        <button 
          className={activeTab === 'multicity' ? 'active' : ''}
          onClick={() => setActiveTab('multicity')}
        >
          🌍 Multi-City Tour
        </button>
        <button 
          className={activeTab === 'graph' ? 'active' : ''}
          onClick={() => setActiveTab('graph')}
        >
          📊 Graph View
        </button>
      </div>

      <div className="content">
        {activeTab === 'pathfinder' && (
          <PathFinder 
            states={states} 
            onPathFound={setSelectedPath}
          />
        )}
        
        {activeTab === 'multicity' && (
          <MultiCityPlanner 
            states={states}
            onTourFound={setSelectedPath}
          />
        )}
        
        {activeTab === 'graph' && graphData && (
          <StateGraph graphData={graphData} />
        )}
      </div>

      {selectedPath && (
        <RouteVisualization 
          path={selectedPath}
          graphData={graphData}
        />
      )}

      <footer className="App-footer">
        <p>Algorithms: Dijkstra | Bellman-Ford | Floyd-Warshall | TSP with DP</p>
      </footer>
    </div>
  );
}

export default App;