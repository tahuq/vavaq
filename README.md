# pesok

pesok grew out of a script I kept copying between projects to handle smart map in text strings.

pesok: compact text utility for smart map (python)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

The tool exists because case folding is not the same as lowercasing for some scripts. A related trap is that whitespace includes more than space and tab in Unicode.

## Usage

```sh
python -m pesok input.txt
```

Or from code:

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A similarity ratio needs a stated denominator to be comparable.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.
- Grapheme clusters, not code points, are what users see as characters.
- The longest common subsequence is quadratic in time without pruning.

## Install

```sh
pip install git+https://github.com/tahuq/vavaq
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N strings |
| `--quiet` | print nothing, only set the exit code |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Case folding is not the same as lowercasing for some scripts. Whitespace includes more than space and tab in Unicode. A similarity ratio needs a stated denominator to be comparable. Unicode normalization (NFC vs NFD) changes byte-level comparisons. Grapheme clusters, not code points, are what users see as characters. The longest common subsequence is quadratic in time without pruning.

## Example report

```
pesok: string 1: ok - case folding is not the same as lowercasing for some scripts
pesok: string 2: ok - whitespace includes more than space and tab in Unicode
pesok: string 3: warn - a similarity ratio needs a stated denominator to be comparab
pesok: string 4: fix - Unicode normalization (NFC vs NFD) changes byte-level compar
pesok: string 5: fix - grapheme clusters, not code points, are what users see as ch
pesok: string 6: fix - the longest common subsequence is quadratic in time without 
pesok: string 7: fix - case folding is not the same as lowercasing for some scripts
pesok: string 8: warn - whitespace includes more than space and tab in Unicode
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
