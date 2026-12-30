# nopoh design notes

These design notes explain why nopoh keeps its next summary report sorted, small and free of runtime dependencies.

Goals: next summary for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- @reboot and other macros are not portable across schedulers, so the parser treats that case explicitly.
