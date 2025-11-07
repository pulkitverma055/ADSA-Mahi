const express = require('express');
const router = express.Router();
const TravelPlanner = require('../algorithms/graphAlgorithms');
const statesData = require('../data/statesGraph');

const planner = new TravelPlanner(statesData);

// Get all states
router.get('/states', (req, res) => {
  res.json({
    success: true,
    states: planner.getAllStates()
  });
});

// Get graph data
router.get('/graph', (req, res) => {
  res.json({
    success: true,
    data: planner.getGraphData()
  });
});

// Shortest path
router.post('/shortest-path', (req, res) => {
  const { start, end, algorithm = 'dijkstra' } = req.body;
  
  if (!start || !end) {
    return res.status(400).json({
      success: false,
      message: 'Start and end states required'
    });
  }
  
  let result;
  if (algorithm === 'bellman-ford') {
    result = planner.bellmanFord(start, end);
  } else {
    result = planner.dijkstra(start, end);
  }
  
  if (!result.path) {
    return res.status(404).json({
      success: false,
      message: 'No path found'
    });
  }
  
  res.json({ success: true, result });
});

// All pairs shortest paths
router.get('/all-pairs-shortest-paths', (req, res) => {
  const result = planner.floydWarshall();
  res.json({ success: true, result });
});

// Multi-city tour
router.post('/multi-city-tour', (req, res) => {
  const { cities, startCity } = req.body;
  
  if (!cities || !Array.isArray(cities) || cities.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Cities array required'
    });
  }
  
  const result = planner.tsp(cities, startCity);
  res.json({ success: true, result });
});

module.exports = router;