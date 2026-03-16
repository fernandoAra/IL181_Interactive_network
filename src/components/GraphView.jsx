import { useEffect, useRef } from 'react';
import cytoscape from 'cytoscape';

function buildStyles() {
  return [
    {
      selector: 'node',
      style: {
        label: 'data(displayLabel)',
        width: 'data(displaySize)',
        height: 'data(displaySize)',
        'font-size': 11,
        color: '#16202b',
        'font-family': '"Avenir Next", "Segoe UI", sans-serif',
        'text-wrap': 'wrap',
        'text-max-width': 110,
        'text-valign': 'bottom',
        'text-margin-y': 8,
        'text-background-color': '#fffaf2',
        'text-background-opacity': 0.88,
        'text-background-padding': 4,
        'border-width': 1.5,
        'border-color': '#f8f2e8',
        'overlay-opacity': 0
      }
    },
    {
      selector: 'node[type = "person"]',
      style: {
        'background-color': '#1f3a5f',
        shape: 'ellipse'
      }
    },
    {
      selector: 'node[type = "entity"]',
      style: {
        'background-color': '#9b6a46',
        shape: 'round-rectangle'
      }
    },
    {
      selector: 'node[type = "intermediary"]',
      style: {
        'background-color': '#2d6f68',
        shape: 'hexagon'
      }
    },
    {
      selector: 'node[type = "address"]',
      style: {
        'background-color': '#73808c',
        shape: 'round-rectangle'
      }
    },
    {
      selector: 'node[type = "jurisdiction"]',
      style: {
        'background-color': '#5d7f74',
        shape: 'diamond'
      }
    },
    {
      selector: 'node[type = "context"]',
      style: {
        'background-color': '#b4937d',
        shape: 'round-rectangle',
        'background-opacity': 0.93
      }
    },
    {
      selector: 'node.is-selected',
      style: {
        'border-width': 3,
        'border-color': '#161e28',
        'shadow-blur': 18,
        'shadow-color': '#a67750',
        'shadow-opacity': 0.28
      }
    },
    {
      selector: 'node.uncertain',
      style: {
        'border-style': 'dashed',
        'border-color': '#b05861',
        'background-opacity': 0.55,
        'text-background-color': '#fff4f1'
      }
    },
    {
      selector: 'edge',
      style: {
        width: 1.7,
        'line-color': '#93a0ac',
        'target-arrow-color': '#93a0ac',
        'target-arrow-shape': 'triangle',
        'arrow-scale': 0.8,
        'curve-style': 'bezier',
        opacity: 0.82
      }
    },
    {
      selector: 'edge.service',
      style: {
        'line-style': 'dashed',
        'line-color': '#6b7d8e',
        'target-arrow-color': '#6b7d8e'
      }
    },
    {
      selector: 'edge.registration',
      style: {
        'line-color': '#7a8a77',
        'target-arrow-color': '#7a8a77'
      }
    },
    {
      selector: 'edge.contextual',
      style: {
        'line-style': 'dotted',
        'line-color': '#b18e74',
        'target-arrow-color': '#b18e74'
      }
    },
    {
      selector: 'edge.uncertain',
      style: {
        'line-style': 'dashed',
        'line-color': '#b05861',
        'target-arrow-color': '#b05861',
        opacity: 0.45
      }
    }
  ];
}

function buildLayout(layoutName) {
  if (layoutName === 'concentric') {
    return {
      name: 'concentric',
      animate: false,
      padding: 48,
      spacingFactor: 1.2,
      concentric: (node) => node.data('centralityWeight'),
      levelWidth: () => 1.4,
    };
  }

  if (layoutName === 'grid') {
    return {
      name: 'grid',
      animate: false,
      padding: 48,
      condense: false,
      avoidOverlap: true,
    };
  }

  return {
    name: 'cose',
    animate: false,
    padding: 48,
    fit: true,
    nodeRepulsion: 180000,
    idealEdgeLength: 130,
    edgeElasticity: 90,
  };
}

function GraphView({
  nodes,
  edges,
  layoutName,
  selectedNodeId,
  resetViewTick,
  onNodeSelect,
}) {
  const containerRef = useRef(null);
  const cyRef = useRef(null);

  useEffect(() => {
    const cy = cytoscape({
      container: containerRef.current,
      elements: [],
      style: buildStyles(),
      minZoom: 0.45,
      maxZoom: 2.4,
      wheelSensitivity: 0.2,
    });

    cy.on('tap', 'node', (event) => {
      onNodeSelect(event.target.id());
    });

    cy.on('tap', (event) => {
      if (event.target === cy) {
        onNodeSelect(null);
      }
    });

    cyRef.current = cy;

    return () => {
      cy.destroy();
      cyRef.current = null;
    };
  }, [onNodeSelect]);

  useEffect(() => {
    const cy = cyRef.current;

    if (!cy) {
      return;
    }

    // Rebuild the graph when the visible data changes so the layout reflects the active framing.
    const elements = [
      ...nodes.map((node) => ({
        data: {
          ...node,
          displaySize: node.displaySize,
        },
        classes: node.classes,
      })),
      ...edges.map((edge) => ({
        data: edge,
        classes: edge.classes,
      })),
    ];

    cy.elements().remove();
    cy.add(elements);
    cy.layout(buildLayout(layoutName)).run();

    if (selectedNodeId) {
      cy.getElementById(selectedNodeId).addClass('is-selected');
    }

    if (cy.elements().length > 0) {
      cy.fit(cy.elements(), 48);
    }
  }, [edges, layoutName, nodes]);

  useEffect(() => {
    const cy = cyRef.current;

    if (!cy) {
      return;
    }

    cy.nodes().removeClass('is-selected');

    if (selectedNodeId) {
      cy.getElementById(selectedNodeId).addClass('is-selected');
    }
  }, [selectedNodeId]);

  useEffect(() => {
    const cy = cyRef.current;

    if (!cy || cy.elements().length === 0) {
      return;
    }

    cy.fit(cy.elements(), 48);
  }, [resetViewTick]);

  return (
    <div className="graph-surface">
      <div
        ref={containerRef}
        className="graph-canvas"
        role="img"
        aria-label="Interactive network graph showing offshore entities, intermediaries, and political context"
      />
      {nodes.length === 0 ? (
        <div className="graph-empty-state">
          No nodes match the current filters. Restore a fuller view to bring context back.
        </div>
      ) : null}
    </div>
  );
}

export default GraphView;
