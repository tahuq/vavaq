# sobos design notes

These design notes explain why sobos keeps its window sort report sorted, small and free of runtime dependencies.

Scope: window sort for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Daylight-saving transitions can skip or repeat a scheduled hour, so the parser treats that case explicitly.
