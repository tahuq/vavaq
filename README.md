# nuvet

This repository holds nuvet, a dependency-free Python helper that makes field score on log files predictable.

nuvet: compact log utility for field score (python)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

Two details cause most bugs here. First, ANSI colour codes end up in files when a TTY is detected wrongly. Second, multi-line stack traces break line-oriented tools.

## Usage

```sh
python -m nuvet input.log
```

Or from code:

```python
from main import run

status = run(["--report", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Trace IDs may be hex, UUIDs or base64 depending on the tracer.
- Time zones are often implied rather than written.
- Timestamps come in several formats in the same file once services are mixed.

## Install

```sh
pip install git+https://github.com/tahuq/vavaq
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N lines |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

ANSI colour codes end up in files when a TTY is detected wrongly. Multi-line stack traces break line-oriented tools. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Time zones are often implied rather than written. Timestamps come in several formats in the same file once services are mixed. Log rotation can split one event across two files.

## Example report

```
nuvet: line 1: warn - ANSI colour codes end up in files when a TTY is detected wro
nuvet: line 2: ok - multi-line stack traces break line-oriented tools
nuvet: line 3: ok - trace IDs may be hex, UUIDs or base64 depending on the trace
nuvet: line 4: warn - time zones are often implied rather than written
nuvet: line 5: ok - timestamps come in several formats in the same file once ser
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

nuvet only handles field score for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
