# fugoh design notes

These design notes explain why fugoh keeps its url lint report sorted, small and free of runtime dependencies.

Scope: url lint for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Multi-line values need quotes and are often mishandled, so the parser treats that case explicitly.
