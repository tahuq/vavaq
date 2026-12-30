# derut design notes

These design notes explain why derut keeps its ansi trace report sorted, small and free of runtime dependencies.

Goals: ansi trace for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer, so the parser treats that case explicitly.
