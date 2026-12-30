# nicuw design notes

These design notes explain why nicuw keeps its toml watch report sorted, small and free of runtime dependencies.

Scope: toml watch for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Variable expansion like ${VAR} is loader-specific, so the parser treats that case explicitly.
