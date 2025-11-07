// Graph Algorithms for Travel Itinerary Planning

class TravelPlanner {
  constructor(statesData) {
    this.states = statesData.states;
    this.connections = statesData.connections;
    this.coordinates = statesData.coordinates;
    this.graph = this.buildGraph();
  }

  buildGraph() {
    const graph = {};
    
    // Initialize graph
    this.states.forEach(state => {
      graph[state] = [];
    });
    
    // Add bidirectional edges
    this.connections.forEach(conn => {
      graph[conn.from].push({ state: conn.to, distance: conn.distance });
      graph[conn.to].push({ state: conn.from, distance: conn.distance });
    });
    
    return graph;
  }

  // Dijkstra's Algorithm - Shortest Path
  dijkstra(start, end) {
    if (!this.graph[start] || !this.graph[end]) {
      return { path: null, distance: Infinity, segments: [] };
    }

    const distances = {};
    const previous = {};
    const pq = [];
    
    // Initialize
    this.states.forEach(state => {
      distances[state] = Infinity;
      previous[state] = null;
    });
    distances[start] = 0;
    
    pq.push({ state: start, distance: 0 });
    
    while (pq.length > 0) {
      // Sort by distance (min heap simulation)
      pq.sort((a, b) => a.distance - b.distance);
      const { state: current, distance: currentDist } = pq.shift();
      
      if (current === end) break;
      if (currentDist > distances[current]) continue;
      
      this.graph[current].forEach(neighbor => {
        const newDist = distances[current] + neighbor.distance;
        
        if (newDist < distances[neighbor.state]) {
          distances[neighbor.state] = newDist;
          previous[neighbor.state] = current;
          pq.push({ state: neighbor.state, distance: newDist });
        }
      });
    }
    
    // Reconstruct path
    const path = [];
    let current = end;
    
    while (current !== null) {
      path.unshift(current);
      current = previous[current];
    }
    
    if (path[0] !== start) {
      return { path: null, distance: Infinity, segments: [] };
    }
    
    const segments = this.getPathSegments(path);
    
    return {
      path,
      distance: distances[end],
      segments,
      algorithm: 'Dijkstra'
    };
  }

  // Bellman-Ford Algorithm
  bellmanFord(start, end) {
    if (!this.graph[start] || !this.graph[end]) {
      return { path: null, distance: Infinity, segments: [] };
    }

    const distances = {};
    const previous = {};
    
    // Initialize
    this.states.forEach(state => {
      distances[state] = Infinity;
      previous[state] = null;
    });
    distances[start] = 0;
    
    // Relax edges |V| - 1 times
    for (let i = 0; i < this.states.length - 1; i++) {
      this.states.forEach(state => {
        if (distances[state] !== Infinity) {
          this.graph[state].forEach(neighbor => {
            const newDist = distances[state] + neighbor.distance;
            if (newDist < distances[neighbor.state]) {
              distances[neighbor.state] = newDist;
              previous[neighbor.state] = state;
            }
          });
        }
      });
    }
    
    // Reconstruct path
    const path = [];
    let current = end;
    
    while (current !== null) {
      path.unshift(current);
      current = previous[current];
    }
    
    if (path[0] !== start) {
      return { path: null, distance: Infinity, segments: [] };
    }
    
    const segments = this.getPathSegments(path);
    
    return {
      path,
      distance: distances[end],
      segments,
      algorithm: 'Bellman-Ford'
    };
  }

  // Floyd-Warshall Algorithm - All Pairs Shortest Path
  floydWarshall() {
    const dist = {};
    const next = {};
    
    // Initialize
    this.states.forEach(i => {
      dist[i] = {};
      next[i] = {};
      this.states.forEach(j => {
        dist[i][j] = i === j ? 0 : Infinity;
        next[i][j] = null;
      });
    });
    
    // Set direct edges
    this.connections.forEach(conn => {
      dist[conn.from][conn.to] = conn.distance;
      dist[conn.to][conn.from] = conn.distance;
      next[conn.from][conn.to] = conn.to;
      next[conn.to][conn.from] = conn.from;
    });
    
    // Floyd-Warshall main loop
    this.states.forEach(k => {
      this.states.forEach(i => {
        this.states.forEach(j => {
          if (dist[i][k] + dist[k][j] < dist[i][j]) {
            dist[i][j] = dist[i][k] + dist[k][j];
            next[i][j] = next[i][k];
          }
        });
      });
    });
    
    return { distances: dist, next };
  }

  // Traveling Salesman Problem using Dynamic Programming
  tsp(cities, startCity = null) {
    if (cities.length === 0) return { tour: [], distance: 0, segments: [] };
    if (cities.length === 1) return { tour: cities, distance: 0, segments: [] };
    
    // If start city specified, reorder
    if (startCity && cities.includes(startCity)) {
      cities = [startCity, ...cities.filter(c => c !== startCity)];
    }
    
    const n = cities.length;
    
    // Precompute distances between all city pairs
    const cityDist = {};
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i !== j) {
          const result = this.dijkstra(cities[i], cities[j]);
          cityDist[`${i}-${j}`] = result.distance;
        }
      }
    }
    
    // DP table
    const dp = Array(1 << n).fill(null).map(() => Array(n).fill(Infinity));
    const parent = Array(1 << n).fill(null).map(() => Array(n).fill(null));
    
    dp[1][0] = 0;
    
    // Fill DP table
    for (let mask = 0; mask < (1 << n); mask++) {
      for (let last = 0; last < n; last++) {
        if (!(mask & (1 << last))) continue;
        if (dp[mask][last] === Infinity) continue;
        
        for (let next = 0; next < n; next++) {
          if (mask & (1 << next)) continue;
          
          const newMask = mask | (1 << next);
          const newDist = dp[mask][last] + cityDist[`${last}-${next}`];
          
          if (newDist < dp[newMask][next]) {
            dp[newMask][next] = newDist;
            parent[newMask][next] = last;
          }
        }
      }
    }
    
    // Find best ending
    const finalMask = (1 << n) - 1;
    let minDist = Infinity;
    let lastCity = -1;
    
    for (let i = 0; i < n; i++) {
      if (dp[finalMask][i] < minDist) {
        minDist = dp[finalMask][i];
        lastCity = i;
      }
    }
    
    // Reconstruct tour
    const tourIndices = [];
    let mask = finalMask;
    let curr = lastCity;
    
    while (curr !== null) {
      tourIndices.push(curr);
      const next = parent[mask][curr];
      if (next !== null) {
        mask ^= (1 << curr);
      }
      curr = next;
    }
    
    tourIndices.reverse();
    const tour = tourIndices.map(i => cities[i]);
    const segments = this.getPathSegments(tour);
    
    return {
      tour,
      distance: minDist,
      segments,
      algorithm: 'TSP-DP'
    };
  }

  getPathSegments(path) {
    const segments = [];
    for (let i = 0; i < path.length - 1; i++) {
      const from = path[i];
      const to = path[i + 1];
      const conn = this.connections.find(
        c => (c.from === from && c.to === to) || (c.from === to && c.to === from)
      );
      segments.push({
        from,
        to,
        distance: conn ? conn.distance : 0
      });
    }
    return segments;
  }

  getAllStates() {
    return this.states;
  }

  getGraphData() {
    return {
      states: this.states,
      connections: this.connections,
      coordinates: this.coordinates
    };
  }
}

module.exports = TravelPlanner;