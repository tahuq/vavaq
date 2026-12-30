# jemit

jemit grew out of a script I kept copying between projects to handle redirect count in HTTP exchanges.

jemit: compact http utility for redirect count (python)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/vavaq
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m jemit input.http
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
| `--max N` | stop after N requests |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |

## Why

Two details cause most bugs here. First, a CORS preflight is only sent for non-simple methods or headers. Second, Vary: Origin is needed when the allowed origin depends on the request.

## Edge cases it handles

- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- A 304 response carries no body, so validators matter.
- Header names are case-insensitive but some proxies still mangle them.

## FAQ

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

A CORS preflight is only sent for non-simple methods or headers. Vary: Origin is needed when the allowed origin depends on the request. Access-Control-Allow-Origin cannot be '*' when credentials are included. A 304 response carries no body, so validators matter. Header names are case-insensitive but some proxies still mangle them. Redirects drop or keep the method depending on the status code.

## Example report

```
jemit: request 1: fix - a CORS preflight is only sent for non-simple methods or head
jemit: request 2: warn - Vary: Origin is needed when the allowed origin depends on th
jemit: request 3: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
jemit: request 4: warn - a 304 response carries no body, so validators matter
jemit: request 5: warn - header names are case-insensitive but some proxies still man
jemit: request 6: warn - redirects drop or keep the method depending on the status co
jemit: request 7: ok - a CORS preflight is only sent for non-simple methods or head
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
