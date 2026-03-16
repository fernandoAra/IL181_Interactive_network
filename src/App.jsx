import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import ControlPanel from './components/ControlPanel.jsx';
import InfoPanel from './components/InfoPanel.jsx';
import NodeInspector from './components/NodeInspector.jsx';
import networkData from './data/network.json';
import {
  LAYOUT_LABELS,
  STORY_VIEWS,
  STORY_VIEW_ORDER,
  createFullTypeVisibility,
  createOwnershipTypeVisibility,
  TYPE_LABELS,
} from './constants.js';

const GraphView = lazy(() => import('./components/GraphView.jsx'));

const NODE_LOOKUP = networkData.nodes.reduce((lookup, node) => {
  lookup[node.id] = node;
  return lookup;
}, {});

function App() {
  const [visibleTypes, setVisibleTypes] = useState(() => createFullTypeVisibility());
  const [hideContext, setHideContext] = useState(false);
  const [emphasizeCentrality, setEmphasizeCentrality] = useState(false);
  const [showUncertainty, setShowUncertainty] = useState(false);
  const [layoutName, setLayoutName] = useState('cose');
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [activeViewId, setActiveViewId] = useState('full');
  const [resetViewTick, setResetViewTick] = useState(0);

  function applyViewState(nextState) {
    const nextVisibleTypes = nextState.visibleTypes ?? visibleTypes;
    const nextHideContext = nextState.hideContext ?? hideContext;
    const nextEmphasizeCentrality = nextState.emphasizeCentrality ?? emphasizeCentrality;
    const nextShowUncertainty = nextState.showUncertainty ?? showUncertainty;
    const nextLayoutName = nextState.layoutName ?? layoutName;
    const nextActiveViewId = nextState.activeViewId ?? activeViewId;

    setVisibleTypes(nextVisibleTypes);
    setHideContext(nextHideContext);
    setEmphasizeCentrality(nextEmphasizeCentrality);
    setShowUncertainty(nextShowUncertainty);
    setLayoutName(nextLayoutName);
    setActiveViewId(nextActiveViewId);
  }

  function applyPreset(mode) {
    if (mode === 'hide-context') {
      applyViewState({
        visibleTypes: createFullTypeVisibility(),
        hideContext: true,
        emphasizeCentrality: false,
        showUncertainty: false,
        layoutName: 'cose',
        activeViewId: mode,
      });
      return;
    }

    if (mode === 'ownership') {
      applyViewState({
        visibleTypes: createOwnershipTypeVisibility(),
        hideContext: true,
        emphasizeCentrality: false,
        showUncertainty: false,
        layoutName: 'grid',
        activeViewId: mode,
      });
      return;
    }

    if (mode === 'structure') {
      applyViewState({
        visibleTypes: createFullTypeVisibility(),
        hideContext: false,
        emphasizeCentrality: false,
        showUncertainty: false,
        layoutName: 'concentric',
        activeViewId: mode,
      });
      return;
    }

    if (mode === 'centrality') {
      applyViewState({
        visibleTypes: createFullTypeVisibility(),
        hideContext: false,
        emphasizeCentrality: true,
        showUncertainty: false,
        layoutName: 'cose',
        activeViewId: mode,
      });
      return;
    }

    if (mode === 'uncertainty') {
      applyViewState({
        visibleTypes: createFullTypeVisibility(),
        hideContext: false,
        emphasizeCentrality: false,
        showUncertainty: true,
        layoutName: 'cose',
        activeViewId: mode,
      });
      return;
    }

    applyViewState({
      visibleTypes: createFullTypeVisibility(),
      hideContext: false,
      emphasizeCentrality: false,
      showUncertainty: false,
      layoutName: 'cose',
      activeViewId: 'full',
    });
  }

  const visibleNodes = useMemo(
    () =>
      networkData.nodes
        .filter((node) => visibleTypes[node.type])
        .filter((node) => !(hideContext && node.isContext))
        .map((node) => ({
          ...node,
          // The manual weight is intentionally exposed as a framing choice rather than a neutral metric.
          displayLabel: showUncertainty && node.isUncertain ? `${node.label} ?` : node.label,
          displaySize: emphasizeCentrality
            ? 28 + node.centralityWeight * 7
            : node.isContext
              ? 34
              : 40,
          classes: showUncertainty && node.isUncertain ? 'uncertain' : '',
        })),
    [emphasizeCentrality, hideContext, showUncertainty, visibleTypes],
  );

  const visibleNodeIds = useMemo(
    () => new Set(visibleNodes.map((node) => node.id)),
    [visibleNodes],
  );

  const visibleEdges = useMemo(
    () =>
      networkData.edges
        .filter((edge) => visibleNodeIds.has(edge.source) && visibleNodeIds.has(edge.target))
        .map((edge) => ({
          ...edge,
          classes:
            showUncertainty && edge.isUncertain
              ? `${edge.kind} uncertain`
              : edge.kind,
        })),
    [showUncertainty, visibleNodeIds],
  );

  const selectedNode = selectedNodeId ? NODE_LOOKUP[selectedNodeId] : null;
  const activeView = STORY_VIEWS[activeViewId] ?? STORY_VIEWS.custom;
  const visibleTypeLabels = useMemo(
    () =>
      Object.entries(visibleTypes)
        .filter(([, isVisible]) => isVisible)
        .map(([type]) => TYPE_LABELS[type]),
    [visibleTypes],
  );
  const framingSummary = useMemo(
    () => [
      {
        label: 'Layout',
        value: LAYOUT_LABELS[layoutName],
      },
      {
        label: 'Visible node types',
        value:
          visibleTypeLabels.length === Object.keys(TYPE_LABELS).length
            ? 'All node types'
            : visibleTypeLabels.join(', '),
      },
      {
        label: 'Context',
        value: hideContext ? 'Hidden' : 'Visible',
      },
      {
        label: 'Centrality emphasis',
        value: emphasizeCentrality ? 'Scaled by manual weight' : 'Neutral node size',
      },
      {
        label: 'Uncertainty',
        value: showUncertainty ? 'Foregrounded with opacity and dashes' : 'Not foregrounded',
      },
    ],
    [emphasizeCentrality, hideContext, layoutName, showUncertainty, visibleTypeLabels],
  );

  useEffect(() => {
    if (selectedNodeId && !visibleNodeIds.has(selectedNodeId)) {
      setSelectedNodeId(null);
    }
  }, [selectedNodeId, visibleNodeIds]);

  return (
    <div className="app-shell">
      <header className="page-header">
        <div className="title-block">
          <p className="eyebrow">Digital Humanities</p>
          <h1>Situated Views of Offshore Networks: The Paulo Guedes Case</h1>
        </div>
        <div className="intro-card">
          <p>
            This project extends a class exercise on offshore network visualization. Rather than
            treating the graph as a transparent window into truth, it uses interaction to show how
            visual framing changes interpretation. Use the Story Views presets to jump into
            ready-made readings of the same dataset, then adjust the manual controls to build a
            custom view of your own.
          </p>
        </div>
      </header>

      <main className="page-grid">
        <ControlPanel
          storyViewOrder={STORY_VIEW_ORDER}
          visibleTypes={visibleTypes}
          hideContext={hideContext}
          emphasizeCentrality={emphasizeCentrality}
          showUncertainty={showUncertainty}
          layoutName={layoutName}
          activeViewId={activeViewId}
          visibleNodeCount={visibleNodes.length}
          visibleEdgeCount={visibleEdges.length}
          onTypeToggle={(type) =>
            applyViewState({
              visibleTypes: {
                ...visibleTypes,
                [type]: !visibleTypes[type],
              },
              activeViewId: 'custom',
            })
          }
          onHideContextChange={(value) =>
            applyViewState({ hideContext: value, activeViewId: 'custom' })
          }
          onEmphasizeCentralityChange={(value) =>
            applyViewState({ emphasizeCentrality: value, activeViewId: 'custom' })
          }
          onShowUncertaintyChange={(value) =>
            applyViewState({ showUncertainty: value, activeViewId: 'custom' })
          }
          onLayoutChange={(value) => applyViewState({ layoutName: value, activeViewId: 'custom' })}
          onResetView={() => setResetViewTick((tick) => tick + 1)}
          onApplyPreset={(mode) => {
            applyPreset(mode);
            setResetViewTick((tick) => tick + 1);
          }}
        />

        <section className="graph-column">
          <div className="graph-header">
            <div>
              <p className="eyebrow">Interactive graph</p>
              <h2>One dataset, multiple stories</h2>
            </div>
            <p className="muted-text">
              Click nodes for detail. Compare presets first, then use the manual controls to see
              how layout, omission, centrality, and uncertainty push the narrative in different
              directions.
            </p>
          </div>

          <div className="graph-stage">
            <Suspense
              fallback={
                <div className="graph-loading">
                  Loading the interactive network graph...
                </div>
              }
            >
              <GraphView
                nodes={visibleNodes}
                edges={visibleEdges}
                layoutName={layoutName}
                selectedNodeId={selectedNodeId}
                resetViewTick={resetViewTick}
                onNodeSelect={setSelectedNodeId}
              />
            </Suspense>
            <NodeInspector node={selectedNode} onClose={() => setSelectedNodeId(null)} />
          </div>
        </section>

        <InfoPanel
          activeView={activeView}
          storyViews={STORY_VIEWS}
          storyViewOrder={STORY_VIEW_ORDER}
          framingSummary={framingSummary}
          selectedNode={selectedNode}
        />
      </main>

      <footer className="page-footer">
        <p>
          Class notes, method, and research references are kept in the README so the page can stay
          focused on how network views tell different stories.
        </p>
      </footer>
    </div>
  );
}

export default App;
