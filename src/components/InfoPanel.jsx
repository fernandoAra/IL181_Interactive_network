import { TYPE_LABELS } from '../constants.js';

function InfoPanel({ activeView, storyViews, storyViewOrder, framingSummary, selectedNode }) {
  const nextViews = storyViewOrder
    .filter((viewId) => viewId !== activeView.id)
    .slice(0, 3)
    .map((viewId) => storyViews[viewId]);

  return (
    <aside className="panel info-panel">
      <section className="panel-section">
        <p className="eyebrow">Current reading</p>
        <h2>{activeView.title}</h2>
        <p className="interpretation-copy">{activeView.interpretation}</p>
        <p className="mode-chip">
          View mode: <strong>{activeView.badge}</strong>
        </p>
      </section>

      <section className="panel-section">
        <h3>How this view is staged</h3>
        <p className="muted-text">
          Use the Story Views cards in the left panel to reach named presets. Any manual change
          below them turns the app into Custom view.
        </p>
        <dl className="framing-summary-list">
          {framingSummary.map((item) => (
            <div key={item.label} className="framing-summary-item">
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel-section">
        <h3>Try next</h3>
        <div className="next-view-list">
          {nextViews.map((view) => (
            <p key={view.id}>
              <strong>{view.title}.</strong> {view.summary}
            </p>
          ))}
        </div>
      </section>

      <section className="panel-section">
        <h3>Selected node</h3>
        {selectedNode ? (
          <div className="node-card">
            <p className="node-label">{selectedNode.label}</p>
            <p className="node-type">{TYPE_LABELS[selectedNode.type]}</p>
            {selectedNode.evidenceStatus ? (
              <p className="node-evidence">Evidence status: {selectedNode.evidenceStatus}</p>
            ) : null}
            <p>{selectedNode.description}</p>
            {selectedNode.uncertaintyNote ? (
              <p className="node-note">{selectedNode.uncertaintyNote}</p>
            ) : null}
          </div>
        ) : (
          <p className="muted-text">
            Click any node in the graph to inspect how it has been labeled and staged in this
            teaching dataset.
          </p>
        )}
      </section>
    </aside>
  );
}

export default InfoPanel;
