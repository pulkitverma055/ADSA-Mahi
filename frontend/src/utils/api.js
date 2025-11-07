import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api/travel';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getAllStates = async () => {
  const response = await api.get('/states');
  return response.data.states;
};

export const getGraphData = async () => {
  const response = await api.get('/graph');
  return response.data.data;
};

export const findShortestPath = async (start, end, algorithm = 'dijkstra') => {
  const response = await api.post('/shortest-path', { start, end, algorithm });
  return response.data.result;
};

export const findMultiCityTour = async (cities, startCity = null) => {
  const response = await api.post('/multi-city-tour', { cities, startCity });
  return response.data.result;
};

export const getAllPairsShortestPaths = async () => {
  const response = await api.get('/all-pairs-shortest-paths');
  return response.data.result;
};

export default api;