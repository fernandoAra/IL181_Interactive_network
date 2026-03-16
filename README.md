# What the Graph Hides

`What the Graph Hides: Paulo Guedes, Offshore Networks, and Conflict of Interest` is a small single-page React app for a digital-humanities assignment. It treats the network graph as an interpretive object rather than a neutral dashboard. The UI is designed to let a viewer manipulate the graph and watch the story change as context, layout, and visual emphasis change.

## Project purpose

This MVP extends a classroom exercise on offshore network visualization with a critical framing:

- removing context can make the network look cleaner while hiding why it mattered publicly
- ownership-only views can make a political controversy look like a neutral legal diagram
- centrality emphasis can visually imply importance even when the metric is manually assigned
- layout choice changes how the same relationships are perceived

The dataset is intentionally small and local. It is a teaching dataset, not an investigative database.

## Class connection

This project extends a class exercise on offshore network visualization by making the graph itself part of the argument. Instead of asking only what the network shows, it asks what different graph settings encourage a viewer to believe.

## Method

- The app uses a small static JSON dataset stored locally in `src/data/network.json`.
- Centrality is manual and pedagogical, not analytically derived from a larger database.
- Some nodes and edges are marked as uncertain on purpose so the uncertainty view can foreground incompleteness rather than hiding it.
- Ready-made story presets are paired with manual controls so the page can show both curated readings and user-made custom framings.

## What the graph hides

The page keeps its focus on the stories told by the network itself. Class context, method, and references live here in the README so the app can stay visually concentrated on:

- layout as narrative
- omission and boundary setting
- centrality as rhetorical emphasis
- uncertainty as a challenge to false certainty
- textual framing through labels, preset names, and interpretation copy

## Install and run

1. Install dependencies:

```bash
npm install
```

2. Start the Vite development server:

```bash
npm run dev
```

3. Open the local URL printed by Vite in your browser.

## GitHub Pages deployment

This project is configured for GitHub Pages with the workflow at `.github/workflows/deploy-pages.yml`.

How it works:

- local development still uses the normal root path
- GitHub Actions sets `GITHUB_PAGES=true` during the build
- `vite.config.js` then automatically uses the repository name as the deployment base path

To publish it:

1. Push this project to a GitHub repository.
2. Make sure your default deployment branch is `main`, or update the workflow if you use a different branch.
3. In GitHub, go to `Settings -> Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Push to `main` or run the workflow manually from the Actions tab.

After deployment, the site URL will usually be:

`https://<your-github-username>.github.io/<your-repository-name>/`

## How the framing controls work

The app includes two layers of control.

### Story Views

- `Full interpretive view`
  - keeps context visible in a force-directed layout
- `Context stripped`
  - removes context nodes while leaving the rest of the network in place
- `Clean ownership diagram`
  - keeps people, entities, and intermediaries only
  - switches to a grid layout to encourage a tidier legal reading
- `Ordered structure view`
  - uses a concentric layout to suggest layers and hierarchy
- `Central actors view`
  - enlarges nodes according to the manual `centralityWeight` field
- `Incomplete evidence view`
  - foregrounds uncertain nodes and edges using opacity, dashes, and uncertainty notes

### Manual controls

- filter nodes by type with checkboxes
- hide or show context nodes
- emphasize central actors by scaling node size from `centralityWeight`
- foreground uncertainty
- switch layouts between `cose`, `concentric`, and `grid`
- reset the viewport after panning and zooming

Any manual change switches the app into `Custom view`, which is the point: the user is no longer consuming a preset story, but composing one.

## Research notes behind the design

These sources shaped the strongest interaction choices in the app:

- Layout switching
  - [The role of interactive graph visualization in exploratory analysis of multiplatform social media networks](https://www.turing.ac.uk/news/publications/role-interactive-graph-visualization-exploratory-analysis-multiplatform-social) reports that different layouts support different tasks, and argues for interactive switching rather than a single fixed layout.
  - [From storytelling to story showing: A critique of narrativity in network visualization](https://tidsskrift.dk/mediekultur/article/view/123215) argues that force-directed layouts are especially good at keeping interpretation open and somewhat ambiguous rather than closing meaning down too quickly.
  - [Network visualization](https://www.cambridge.org/core/books/abs/network-science/network-visualization/A15262C501B19536754BB64A67FB5D9A) describes layout and filtering as iterative analytical choices rather than neutral defaults.
- Boundary and filtering controls
  - [Visualization rhetoric: Framing effects in narrative visualization](https://www.scholars.northwestern.edu/en/publications/visualization-rhetoric-framing-effects-in-narrative-visualization/) explains that framing in visualization happens through additions and omissions in data, representation, annotation, and interactivity.
  - [Overcoming the effects of false positives and threshold bias in graph theoretical analyses of neuroimaging data](https://pmc.ncbi.nlm.nih.gov/articles/PMC4558463/) shows that thresholding and false positives can change network measures. In this app, that finding is used as an analogy for how filtered graphs can stabilize one story while suppressing others.
- Centrality emphasis
  - The `Central actors view` is a teaching device built around the same caution: if network measures are sensitive to modeling and threshold choices, then large nodes can imply more certainty and importance than the evidence warrants.
- Uncertainty and missingness
  - [Confronting uncertainty in network diagrams for digital humanities](https://library.oapen.org/handle/20.500.12657/93886) argues that DH network diagrams should foreground uncertainty rather than hide it behind false visual confidence.
- Textual framing and positionality
  - [Data Feminism](https://data-feminism.mitpress.mit.edu/) informed the decision to make the preset names and interpretation text openly positional rather than pretending the graph is self-explanatory.
- Readability and clutter
  - [Comparing the Readability of Graph Layouts using Eyetracking and Task-oriented Analysis](https://diglib.eg.org/items/569edb60-0b1b-4cfe-80cf-212280093f74) shows that different layouts support different tasks and that readability is tied to layout choice rather than separable from interpretation.

## Further direction not yet implemented

- Community coloring / clustering could be added later as another story view.
- [Community detection in networks: A user guide](https://www.sciencedirect.com/science/article/pii/S0370157316302964) is a useful caution here because it emphasizes that community detection is not a single universally correct discovery process.

## Data structure

The demo dataset lives at `src/data/network.json`.

It uses this shape:

```json
{
  "nodes": [
    {
      "id": "paulo-guedes",
      "label": "Paulo Guedes",
      "type": "person",
      "description": "...",
      "isContext": false,
      "centralityWeight": 5,
      "isUncertain": false,
      "evidenceStatus": "..."
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "paulo-guedes",
      "target": "dreadnoughts-international",
      "label": "beneficial owner",
      "kind": "ownership"
    }
  ]
}
```

## Swapping in a future Neo4j-exported dataset

When you are ready to replace the teaching dataset with a Neo4j export:

1. Keep the same top-level `nodes` and `edges` arrays.
2. Make sure each node still includes:
   - `id`
   - `label`
   - `type`
   - `description`
   - `isContext`
   - `centralityWeight`
3. Optionally include uncertainty metadata used by the new preset:
   - `isUncertain`
   - `evidenceStatus`
   - `uncertaintyNote`
4. Make sure each edge includes:
   - `id`
   - `source`
   - `target`
   - `label`
   - `kind`
5. Optionally mark uncertain edges with `isUncertain`.
6. Replace the contents of `src/data/network.json`.

No backend changes are needed for this MVP because the graph reads directly from the local JSON file.
