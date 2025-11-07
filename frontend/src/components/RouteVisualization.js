import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './RouteVisualization.css';

function RouteVisualization({ path, graphData }) {
  const svgRef = useRef();

  useEffect(() => {
    if (!path || !graphData) return;

    drawVisualization();
  }, [path, graphData]);

  const drawVisualization = () => {
    const routePath = path.path || path.tour;
    if (!routePath) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 1200;
    const height = 600;

    svg.attr('width', width).attr('height', height);

    const g = svg.append('g')
      .attr('transform', 'translate(50, 50)');

    // Create nodes for path
    const nodes = routePath.map((state, index) => ({
      id: state,
      index: index,
      x: (graphData.coordinates[state].lng - 68) * 12,
      y: (36 - graphData.coordinates[state].lat) * 20
    }));

    // Create links for path
    const links = [];
    for (let i = 0; i < routePath.length - 1; i++) {
      links.push({
        source: routePath[i],
        target: routePath[i + 1]
      });
    }

    // Draw all state connections (faded)
    graphData.connections.forEach(conn => {
      const source = nodes.find(n => n.id === conn.from);
      const target = nodes.find(n => n.id === conn.to);
      
      if (source && target) {
        g.append('line')
          .attr('x1', source.x)
          .attr('y1', source.y)
          .attr('x2', target.x)
          .attr('y2', target.y)
          .attr('stroke', '#e0e0e0')
          .attr('stroke-width', 1)
          .attr('stroke-opacity', 0.3);
      }
    });

    // Draw highlighted path
    const pathLine = g.append('g')
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('class', 'route-link')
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
      .attr('stroke', '#667eea')
      .attr('stroke-width', 4)
      .attr('stroke-opacity', 0)
      .transition()
      .duration(1000)
      .attr('stroke-opacity', 1);

    // Draw nodes
    const node = g.append('g')
      .selectAll('circle')
      .data(nodes)
      .enter()
      .append('circle')
      .attr('class', 'route-node')
      .attr('cx', d => d.x)
      .attr('cy', d => d.y)
      .attr('r', 0)
      .attr('fill', (d, i) => {
        if (i === 0) return '#28a745'; // Start
        if (i === nodes.length - 1) return '#dc3545'; // End
        return '#667eea'; // Middle
      })
      .attr('stroke', '#fff')
      .attr('stroke-width', 3)
      .transition()
      .duration(500)
      .delay((d, i) => i * 100)
      .attr('r', 12);

    // Add labels
    const labels = g.append('g')
      .selectAll('text')
      .data(nodes)
      .enter()
      .append('text')
      .attr('class', 'route-label')
      .attr('x', d => d.x + 15)
      .attr('y', d => d.y + 5)
      .text(d => `${d.index + 1}. ${d.id}`)
      .attr('font-size', '13px')
      .attr('fill', '#333')
      .attr('font-weight', '700')
      .attr('opacity', 0)
      .transition()
      .duration(500)
      .delay((d, i) => i * 100)
      .attr('opacity', 1);
  };

  if (!path || !graphData) return null;

  return (
    <div className="route-visualization">
      <h2>🗺️ Route Visualization</h2>
      <div className="viz-legend">
        <div className="legend-item">
          <div className="legend-color start"></div>
          <span>Start Point</span>
        </div>
        <div className="legend-item">
          <div className="legend-color middle"></div>
          <span>Waypoint</span>
        </div>
        <div className="legend-item">
          <div className="legend-color end"></div>
          <span>End Point</span>
        </div>
        <div className="legend-item">
          <div className="legend-line"></div>
          <span>Route Path</span>
        </div>
      </div>
      <div className="viz-container">
        <svg ref={svgRef}></svg>
      </div>
    </div>
  );
}

export default RouteVisualization;