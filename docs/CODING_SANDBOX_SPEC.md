# Coding Playground — Isolated Sandbox Specification

User-submitted code must **never** be executed inside the main Node.js Express API server.

## Execution Safeguards
- Run submissions inside an isolated Docker/gVisor/Firecracker worker container with `--network=none`.
- Enforce strict resource limits: `256MB` memory, `0.5` vCPU, read-only root filesystem, and `2s` wall-clock timeout.
- Capture `stdout`/`stderr` bounded to `64KB` and compare against test-case expectations.
- Persist execution verdict (`Accepted`, `Wrong Answer`, `Time Limit Exceeded`) in `submissions`.
