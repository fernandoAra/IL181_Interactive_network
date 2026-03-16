import { useState } from 'react';
import {
  LAYOUT_OPTIONS,
  NODE_TYPES,
  STORY_VIEWS,
  TYPE_LABELS,
} from '../constants.js';

function ControlPanel({
  storyViewOrder,
  visibleTypes,
  hideContext,
  emphasizeCentrality,
  showUncertainty,
  layoutName,
  activeViewId,
  visibleNodeCount,
  visibleEdgeCount,
  onTypeToggle,
  onHideContextChange,
  onEmphasizeCentralityChange,
  onShowUncertaintyChange,
  onLayoutChange,
  onResetView,
  onApplyPreset,
}) {
  const [storyViewsOpen, setStoryViewsOpen] = useState(false);
  const activeView = STORY_VIEWS[activeViewId];

  return (
    <aside className="panel control-panel">
      <div className="panel-heading">
        <p className="eyebrow">Controls</p>
        <h2>Frame the network</h2>
        <p className="panel-intro">
          These controls are part of the argument. Each change edits what counts as the network and
          what kind of story it appears to tell.
        </p>
      </div>

      <section className="panel-section">
        <div className="section-header-row">
          <div>
            <h3>Story views</h3>
            <p className="panel-note">
              Ready-to-go readings of the same dataset.
            </p>
          </div>
          <button
            type="button"
            className="section-toggle"
            onClick={() => setStoryViewsOpen((isOpen) => !isOpen)}
            aria-expanded={storyViewsOpen}
          >
            {storyViewsOpen ? 'Hide' : 'Show'}
          </button>
        </div>

        <div className="story-view-status">
          <span className="story-view-meta">{activeView.badge}</span>
          <span className="story-view-status-copy">
            Current preset: <strong>{activeView.title}</strong>
          </span>
        </div>

        {storyViewsOpen ? (
          <div className="story-view-list">
            {storyViewOrder.map((viewId) => {
              const view = STORY_VIEWS[viewId];

              return (
                <button
                  key={viewId}
                  type="button"
                  className={`story-view-card ${activeViewId === viewId ? 'active' : ''}`}
                  onClick={() => onApplyPreset(viewId)}
                  aria-pressed={activeViewId === viewId}
                >
                  <span className="story-view-meta">{view.badge}</span>
                  <span className="story-view-title">{view.title}</span>
                  <span className="story-view-summary">{view.summary}</span>
                </button>
              );
            })}
          </div>
        ) : null}
      </section>

      <div className="panel-section stats-row" aria-label="Visible graph counts">
        <div>
          <span className="stat-value">{visibleNodeCount}</span>
          <span className="stat-label">visible nodes</span>
        </div>
        <div>
          <span className="stat-value">{visibleEdgeCount}</span>
          <span className="stat-label">visible edges</span>
        </div>
      </div>

      <fieldset className="panel-section">
        <legend>Manual framing controls</legend>
        <label className="toggle-row">
          <span>Hide context nodes</span>
          <input
            type="checkbox"
            checked={hideContext}
            onChange={(event) => onHideContextChange(event.target.checked)}
          />
        </label>
        <label className="toggle-row">
          <span>Emphasize central actors</span>
          <input
            type="checkbox"
            checked={emphasizeCentrality}
            onChange={(event) => onEmphasizeCentralityChange(event.target.checked)}
          />
        </label>
        <label className="toggle-row">
          <span>Foreground uncertainty</span>
          <input
            type="checkbox"
            checked={showUncertainty}
            onChange={(event) => onShowUncertaintyChange(event.target.checked)}
          />
        </label>
        <label className="select-row">
          <span>Layout</span>
          <select value={layoutName} onChange={(event) => onLayoutChange(event.target.value)}>
            {LAYOUT_OPTIONS.map((layout) => (
              <option key={layout.value} value={layout.value}>
                {layout.label}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="secondary-button" onClick={onResetView}>
          Reset view
        </button>
      </fieldset>

      <fieldset className="panel-section">
        <legend>Node types</legend>
        <div className="checkbox-list">
          {NODE_TYPES.map((type) => (
            <label key={type} className="checkbox-item">
              <input
                type="checkbox"
                checked={visibleTypes[type]}
                onChange={() => onTypeToggle(type)}
              />
              <span>{TYPE_LABELS[type]}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </aside>
  );
}

export default ControlPanel;
