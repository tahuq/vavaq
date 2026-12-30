# Using tetap

This usage guide shows how to run tetap on network identifiers, from a one-off spf watch check to a step in a CI job.

```sh
python -m tetap input.net
```

Or from code:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N records |
| `--stdin` | read from standard input instead of a file |
