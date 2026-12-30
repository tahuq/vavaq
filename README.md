# taqiw

This repository holds taqiw, a dependency-free Python helper that makes sentence sort on text strings predictable.

taqiw: compact text utility for sentence sort (python)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Usage

```sh
python -m taqiw input.txt
```

Or from code:

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, case folding is not the same as lowercasing for some scripts. Second, a similarity ratio needs a stated denominator to be comparable.

## Install

```sh
pip install git+https://github.com/tahuq/vavaq
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Grapheme clusters, not code points, are what users see as characters.
- Whitespace includes more than space and tab in Unicode.
- The longest common subsequence is quadratic in time without pruning.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It does not try to repair every malformed string; it reports what it cannot handle.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

Case folding is not the same as lowercasing for some scripts. A similarity ratio needs a stated denominator to be comparable. Grapheme clusters, not code points, are what users see as characters. Whitespace includes more than space and tab in Unicode. The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Example report

```
taqiw: string 1: ok - case folding is not the same as lowercasing for some scripts
taqiw: string 2: ok - a similarity ratio needs a stated denominator to be comparab
taqiw: string 3: ok - grapheme clusters, not code points, are what users see as ch
taqiw: string 4: fix - whitespace includes more than space and tab in Unicode
taqiw: string 5: ok - the longest common subsequence is quadratic in time without 
taqiw: string 6: warn - Unicode normalization (NFC vs NFD) changes byte-level compar
taqiw: string 7: fix - case folding is not the same as lowercasing for some scripts
taqiw: string 8: ok - a similarity ratio needs a stated denominator to be comparab
taqiw: string 9: ok - grapheme clusters, not code points, are what users see as ch
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
