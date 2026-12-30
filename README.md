# wijok

This repository holds wijok, a dependency-free Python helper that makes redirect audit on HTTP exchanges predictable.

wijok: compact http utility for redirect audit (python)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

Two details cause most bugs here. First, Vary: Origin is needed when the allowed origin depends on the request. Second, a 304 response carries no body, so validators matter.

## Usage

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

## Edge cases it handles

- A CORS preflight is only sent for non-simple methods or headers.
- Header names are case-insensitive but some proxies still mangle them.
- Redirects drop or keep the method depending on the status code.

## Install

```sh
pip install git+https://github.com/tahuq/vavaq
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N requests |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Vary: Origin is needed when the allowed origin depends on the request. A 304 response carries no body, so validators matter. A CORS preflight is only sent for non-simple methods or headers. Header names are case-insensitive but some proxies still mangle them. Redirects drop or keep the method depending on the status code. Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Example report

```
wijok: request 1: fix - Vary: Origin is needed when the allowed origin depends on th
wijok: request 2: ok - a 304 response carries no body, so validators matter
wijok: request 3: warn - a CORS preflight is only sent for non-simple methods or head
wijok: request 4: warn - header names are case-insensitive but some proxies still man
wijok: request 5: fix - redirects drop or keep the method depending on the status co
wijok: request 6: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
wijok: request 7: fix - Vary: Origin is needed when the allowed origin depends on th
wijok: request 8: ok - a 304 response carries no body, so validators matter
wijok: request 9: fix - a CORS preflight is only sent for non-simple methods or head
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
