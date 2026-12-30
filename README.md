# dahup

dahup grew out of a script I kept copying between projects to handle trace watch in log files.

dahup: compact log utility for trace watch (python)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Usage

```sh
python -m dahup input.log
```

Or from code:

```python
from main import run

status = run(["--fix", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, log rotation can split one event across two files. Second, multi-line stack traces break line-oriented tools.

## Install

```sh
pip install git+https://github.com/tahuq/vavaq
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Time zones are often implied rather than written.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer.
- ANSI colour codes end up in files when a TTY is detected wrongly.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N lines |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams lines where the format allows, so memory stays roughly flat.


## Contributing

Small pull requests with a test case are welcome.

## Background

Log rotation can split one event across two files. Multi-line stack traces break line-oriented tools. Time zones are often implied rather than written. Trace IDs may be hex, UUIDs or base64 depending on the tracer. ANSI colour codes end up in files when a TTY is detected wrongly. Timestamps come in several formats in the same file once services are mixed.

## Example report

```
dahup: line 1: ok - log rotation can split one event across two files
dahup: line 2: ok - multi-line stack traces break line-oriented tools
dahup: line 3: fix - time zones are often implied rather than written
dahup: line 4: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
dahup: line 5: ok - ANSI colour codes end up in files when a TTY is detected wro
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

dahup only handles trace watch for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
