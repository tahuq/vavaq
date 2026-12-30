# cohic design notes

These design notes explain why cohic keeps its jitter stats report sorted, small and free of runtime dependencies.

Scope: jitter stats for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Time zones must be explicit or the host clock decides, so the parser treats that case explicitly.
