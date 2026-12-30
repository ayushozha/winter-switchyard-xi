# Switchyard XI

Compare passing routes across providers and build pre-match team features from a single normalized event schema.

[Open Switchyard XI](https://winterlabs.srv1165436.hstgr.cloud/switchyard-xi/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/switchyard-xi/watch.html) · [Read the project notes](projects/switchyard-xi/README.md)

[![Switchyard XI film poster](projects/switchyard-xi/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/switchyard-xi/watch.html)

Built for [Soccer Feature Design Hackathon](https://www.kaggle.com/competitions/soccer-feature-design-hackathon). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/switchyard-xi/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/switchyard-xi/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py switchyard-xi
```

To test the hosted app and film playback, run `python test/flows.py switchyard-xi --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/switchyard-xi/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/projects/switchyard-xi/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/motion/switchyard-xi) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/switchyard-xi.mp4). The film’s SHA-256 digest is `5ebd8ba59d73564b3e89e6fb4c8c059ca8c45683968554e24adf5a9c6ea1cfb1`.
