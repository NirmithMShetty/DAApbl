# TrustNet — Centralized Authority Network Routing

DAA (Design & Analysis of Algorithms) PBL project — RVCE.

TrustNet simulates a **centralized, hierarchy-enforced communication network**. One node is the
**Root Admin**; every other user earns a **Relationship Score (0–100)** with the Admin through
messaging. That score drives the user's **priority tier (P1–P5)**, their **position in the network
graph** (trusted nodes orbit closer to the Admin), and their **routing cost**:

```
NodeCost = 100 − RelationshipScore + 1
```

The Route Analysis module compares **Dijkstra's algorithm** (trust-weighted paths) against **BFS**
(fewest hops) on the live trust graph.

## Trust Model (v2)

```
score = decay(oldScore) + qualityWeight(direction) × saturation(currentScore) − penalties
```

- **Diminishing returns:** `gain per message = Base / (1 + score/20)` — spam gets you nowhere
- **Direction weighting:** Admin→User = 8 base pts, User→Admin = 2, Peer↔Peer = 4 (you can't force the admin to reply, so high trust means real engagement)
- **Decay:** all scores ×0.95 per simulated day (60 s of runtime) — trust fades if you go quiet
- **Penalties:** flagging a message as spam/malicious costs the sender 15 points

## Run it

```bash
npm install
npm run dev      # → http://localhost:5173
```

`npm run build` type-checks and produces a production bundle.

## Tech

React 19 · TypeScript · Vite · Tailwind CSS v4 · react-force-graph-2d · react-router v7.
Client-side only; state persists in localStorage.

## Authors

- Nirmith M Shetty
- Nishanth Prabhu
