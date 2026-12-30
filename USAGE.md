# Using wudah

This usage guide shows how to run wudah on HTTP exchanges, from a one-off cookie guard check to a step in a CI job.

```sh
python -m wudah input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N requests |
| `--strict` | fail on the first problem instead of collecting all of them |
