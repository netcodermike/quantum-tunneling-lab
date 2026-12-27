# Quantum Tunneling Lab

Send a quantum wave packet into a barrier and track reflected and transmitted probability. Change the barrier height, width, and packet energy in a browser-based Schrödinger simulation.

[Play on SurfingCoder](https://surfingcoder.com/apps/quantum-tunneling-lab/).

![A scattered wave packet shows probability on each side of a rectangular barrier, with a separate plane-wave transmission prediction.](docs/demo.webp)

Select **Step 0.18** while paused to evolve ten solver steps and inspect the changing probabilities without starting continuous playback.

## Model

A one-dimensional Crank–Nicolson solver evolves a Gaussian packet. The graph shows the complex wave’s probability density and the barrier. The central-energy plane-wave formula provides a separate stationary comparison.

## Run locally

Serve this directory with `python -m http.server 8000` and open `http://localhost:8000/`. The app uses HTML, CSS, JavaScript modules, and Canvas and runs offline once served locally.

## Verify

Run `node --test` with Node.js 22 or newer.

## Reference

[OpenStax on quantum tunneling](https://openstax.org/books/university-physics-volume-3/pages/7-6-the-quantum-tunneling-of-particles-through-potential-barriers)

## Barrier trials (browser)

Change barrier width at fixed energy to compare predicted transmission.

Choose **Capture A** below the workspace, adjust the controls, then choose **Capture B**. The two snapshots stay fixed while you experiment. Replace B to try another variation. A new A starts a fresh pair. Clear pair discards both without changing the current view. Captures are local to this page and disappear on reload.

![Two captured browser results](docs/comparison.webp)
