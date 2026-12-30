# camoz

camoz checks HTTP exchanges for via map problems and prints a short, stable report you can diff in CI.

camoz: compact http utility for via map (python)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Usage

```sh
python -m camoz input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because header names are case-insensitive but some proxies still mangle them. A related trap is that redirects drop or keep the method depending on the status code.

## Install

```sh
pip install git+https://github.com/tahuq/vavaq
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- A CORS preflight is only sent for non-simple methods or headers.
- Vary: Origin is needed when the allowed origin depends on the request.
- A 304 response carries no body, so validators matter.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N requests |

## Limitations

It does not try to repair every malformed request; it reports what it cannot handle.

## FAQ

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Header names are case-insensitive but some proxies still mangle them. Redirects drop or keep the method depending on the status code. A CORS preflight is only sent for non-simple methods or headers. Vary: Origin is needed when the allowed origin depends on the request. A 304 response carries no body, so validators matter. Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Example report

```
camoz: request 1: fix - header names are case-insensitive but some proxies still man
camoz: request 2: warn - redirects drop or keep the method depending on the status co
camoz: request 3: warn - a CORS preflight is only sent for non-simple methods or head
camoz: request 4: fix - Vary: Origin is needed when the allowed origin depends on th
camoz: request 5: fix - a 304 response carries no body, so validators matter
camoz: request 6: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
camoz: request 7: ok - header names are case-insensitive but some proxies still man
camoz: request 8: warn - redirects drop or keep the method depending on the status co
camoz: request 9: ok - a CORS preflight is only sent for non-simple methods or head
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
