import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './StateGraph.css';

function StateGraph({ graphData }) {
  const svgRef = useRef();

  useEffect(() => {
    if (!graphData) return;

    drawGraph();
  }, [graphData]);

  const drawGraph = () => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 1200;
    const height = 800;
    const margin = { top: 20, right: 20, bottom: 20, left: 20 };

    svg.attr('width', width).attr('height', height);

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Create nodes array
    const nodes = graphData.states.map(state => ({
      id: state,
      x: (graphData.coordinates[state].lng - 68) * 15,
      y: (36 - graphData.coordinates[state].lat) * 25
    }));

    // Create links array
    const links = graphData.connections.map(conn => ({
      source: conn.from,
      target: conn.to,
      distance: conn.distance
    }));

    // Draw links
    const link = g.append('g')
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('class', 'graph-link')
      .attr('x1', d => {
        const node = nodes.find(n => n.id === d.source);
        return node ? node.x : 0;
      })
      .attr('y1', d => {
        const node = nodes.find(n => n.id === d.source);
        return node ? node.y : 0;
      })
      .attr('x2', d => {
        const node = nodes.find(n => n.id === d.target);
        return node ? node.x : 0;
      })
      .attr('y2', d => {
        const node = nodes.find(n => n.id === d.target);
        return node ? node.y : 0;
      })
      .attr('stroke', '#999')
      .attr('stroke-width', 2)
      .attr('stroke-opacity', 0.6);

    // Draw nodes
    const node = g.append('g')
      .selectAll('circle')
      .data(nodes)
      .enter()
      .append('circle')
      .attr('class', 'graph-node')
      .attr('cx', d => d.x)
      .attr('cy', d => d.y)
      .attr('r', 8)
      .attr('fill', '#667eea')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2);

    // Add labels
    const labels = g.append('g')
      .selectAll('text')
      .data(nodes)
      .enter()
      .append('text')
      .attr('class', 'graph-label')
      .attr('x', d => d.x + 12)
      .attr('y', d => d.y + 4)
      .text(d => d.id)
      .attr('font-size', '12px')
      .attr('fill', '#333')
      .attr('font-weight', '600');

    // Add zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([0.5, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);
  };

  return (
    <div className="state-graph">
      <h2>📊 Indian States Graph Network</h2>
      <p className="graph-info">
        Interactive graph showing all {graphData?.states.length} states and their connections. 
        Zoom and pan to explore!
      </p>
      <div className="graph-container">
        <svg ref={svgRef}></svg>
      </div>
      <div className="graph-stats">
        <div className="stat-item">
          <strong>States:</strong> {graphData?.states.length}
        </div>
        <div className="stat-item">
          <strong>Connections:</strong> {graphData?.connections.length}
        </div>
      </div>
    </div>
  );
}

export default StateGraph;