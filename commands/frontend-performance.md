---
name: frontend-performance
description: Profile a frontend bottleneck and verify the effect of a targeted fix.
---

Use the [buttonkite skill](../skills/buttonkite/SKILL.md) bundled with this plugin. Apply the performance workflow to the request accompanying this command.

1. Name the affected action or load phase and choose a representative baseline. For React or Next.js start with React performance. For other browser work start with Performance.
2. Trace network, JavaScript, layout, paint, and memory only as relevant to the symptom. Apply the smallest fix that addresses the observed bottleneck if implementation was requested.
3. Repeat the scenario under comparable conditions. Report measured impact separately from hypotheses, and verify correctness and input responsiveness.
