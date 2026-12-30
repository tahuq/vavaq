# taqiw design notes

These design notes explain why taqiw keeps its sentence sort report sorted, small and free of runtime dependencies.

Scope: sentence sort for text strings, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons, so the parser treats that case explicitly.
