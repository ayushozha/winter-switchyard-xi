# Switchyard XI

Compare passing routes across providers and build pre-match team features from a single normalized event schema.

Built for [Soccer Feature Design Hackathon](https://www.kaggle.com/competitions/soccer-feature-design-hackathon).

## Run locally

Run `python -m http.server 8000` in this folder. Open http://localhost:8000 in a browser. Run `node --test engine.test.mjs` for unit tests.

## Method

Normalize each provider independently with fields team, game, date, event, success, x, y, end_x, end_y. Use a left-to-right attacking coordinate system with both axes scaled 0–100. Set success to 0 or 1. Supply event names pass, carry, recovery, interception and shot, mapping both providers to these definitions. A switch spans at least 40 points laterally. A half-space entry crosses into the last third and ends 10–26 points from the center line. The extractor computes ten metrics over three trailing windows for thirty pre-match features. Never count an event from both providers in a single pass.

Run Python 3 with pandas installed. Use python features.py events.csv to write features.csv. For a notebook, run the supplied notebook with events.csv available to the kernel. Empty history remains blank. A team’s feature history excludes the current date entirely to avoid doubleheader leakage. Each reference day counts equally. Models should handle missing history and be evaluated with a chronological holdout. Only fictional observations appear on the page.

## Scope

Confirm the official format, normalize Opta and Wyscout records separately and run the feature pipeline on the competition files. Evaluate the feature table before submitting the notebook, documentation and computed features to Kaggle.

The browser examples are synthetic. No credentials or external requests are needed for the demo. OpenAI Codex developed this project. The code is released under MIT. Fonts remain under their accompanying OFL licenses.
