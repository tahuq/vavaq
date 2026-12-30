# Using wijok

This usage guide shows how to run wijok on HTTP exchanges, from a one-off redirect audit check to a step in a CI job.

```sh
python -m wijok input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N requests |
| `--strict` | fail on the first problem instead of collecting all of them |
