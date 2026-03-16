export const NODE_TYPES = [
  'person',
  'entity',
  'intermediary',
  'address',
  'jurisdiction',
  'context',
];

export const TYPE_LABELS = {
  person: 'Person',
  entity: 'Entity',
  intermediary: 'Intermediary',
  address: 'Address',
  jurisdiction: 'Jurisdiction',
  context: 'Context',
};

export const LAYOUT_OPTIONS = [
  { value: 'cose', label: 'Force-directed' },
  { value: 'concentric', label: 'Concentric' },
  { value: 'grid', label: 'Grid' },
];

export const LAYOUT_LABELS = {
  cose: 'Force-directed',
  concentric: 'Concentric',
  grid: 'Grid',
};

export const STORY_VIEW_ORDER = [
  'full',
  'hide-context',
  'ownership',
  'structure',
  'centrality',
  'uncertainty',
];

export const STORY_VIEWS = {
  full: {
    id: 'full',
    title: 'Full interpretive view',
    badge: 'Preset',
    summary:
      'Keeps context in a force-directed layout so political stakes stay entangled with offshore structure.',
    interpretation:
      'This version keeps political and interpretive context visible, making the network feel less like a purely technical ownership diagram.',
  },
  'hide-context': {
    id: 'hide-context',
    title: 'Context stripped',
    badge: 'Preset',
    summary:
      'Removes context nodes while keeping the rest of the network intact, producing a cleaner but narrower story.',
    interpretation:
      'Removing context makes the graph cleaner, but it also strips away why this network mattered publicly.',
  },
  ownership: {
    id: 'ownership',
    title: 'Clean ownership diagram',
    badge: 'Preset',
    summary:
      'Shows only people, entities, and intermediaries in a grid, encouraging a procedural legal reading.',
    interpretation:
      'This view suggests a neutral legal structure and a tidy chain of control while downplaying political conflict-of-interest concerns.',
  },
  structure: {
    id: 'structure',
    title: 'Ordered structure view',
    badge: 'Preset',
    summary:
      'Uses a concentric layout to imply layers, hierarchy, and coherence even though the same data can be arranged differently.',
    interpretation:
      'Concentric ordering can make the network appear more settled, layered, and hierarchical than a force-directed layout does.',
  },
  centrality: {
    id: 'centrality',
    title: 'Central actors view',
    badge: 'Preset',
    summary:
      'Scales nodes by manual centrality weight so a few actors dominate the visual field.',
    interpretation:
      'Making some nodes visually larger can imply causal or moral importance, even when centrality is only one analytic choice.',
  },
  uncertainty: {
    id: 'uncertainty',
    title: 'Incomplete evidence view',
    badge: 'Preset',
    summary:
      'Foregrounds uncertain nodes and ties with opacity and dashes to resist false certainty.',
    interpretation:
      'This view shifts the story from neat explanation to partial evidence, reminding the viewer that some links are interpretive or schematic.',
  },
  custom: {
    id: 'custom',
    title: 'Custom view',
    badge: 'Manual',
    summary:
      'A hand-built reading created by mixing your own filters, layouts, and emphasis choices.',
    interpretation:
      'This custom view mixes filtering and emphasis choices. The graph is still interpretive, but now the narrative is being shaped by your own selections.',
  },
};

export function createFullTypeVisibility() {
  return NODE_TYPES.reduce((visibility, type) => {
    visibility[type] = true;
    return visibility;
  }, {});
}

export function createOwnershipTypeVisibility() {
  return NODE_TYPES.reduce((visibility, type) => {
    visibility[type] = ['person', 'entity', 'intermediary'].includes(type);
    return visibility;
  }, {});
}
