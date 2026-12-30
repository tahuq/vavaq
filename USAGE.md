# Using xipuk

This usage guide shows how to run xipuk on CSV files, from a one-off escape guard check to a step in a CI job.

```sh
python -m xipuk input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N rows |
| `--quiet` | print nothing, only set the exit code |
