# rulaz design notes

These design notes explain why rulaz keeps its time summary report sorted, small and free of runtime dependencies.

Scope: time summary for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- ANSI colour codes end up in files when a TTY is detected wrongly, so the parser treats that case explicitly.
