import { TYPE_LABELS } from '../constants.js';

function NodeInspector({ node, onClose }) {
  if (!node) {
    return null;
  }

  return (
    <aside className="node-inspector" aria-live="polite" aria-label="Selected node details">
      <div className="node-inspector-header">
        <div>
          <p className="eyebrow">Selected node</p>
          <h3 className="node-inspector-title">{node.label}</h3>
          <p className="node-type">{TYPE_LABELS[node.type]}</p>
        </div>
        <button type="button" className="node-inspector-close" onClick={onClose} aria-label="Close node details">
          Close
        </button>
      </div>

      {node.evidenceStatus ? (
        <p className="node-evidence">Evidence status: {node.evidenceStatus}</p>
      ) : null}

      <p className="node-inspector-copy">{node.description}</p>

      {node.uncertaintyNote ? (
        <p className="node-note">{node.uncertaintyNote}</p>
      ) : null}
    </aside>
  );
}

export default NodeInspector;
