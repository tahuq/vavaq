# sosal design notes

These design notes explain why sosal keeps its crc32 count report sorted, small and free of runtime dependencies.

Scope: crc32 count for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Hex digests may be upper or lower case for the same value, so the parser treats that case explicitly.
