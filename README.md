# muraj

muraj checks JSON documents for ref fix problems and prints a short, stable report you can diff in CI.

muraj: compact json utility for ref fix (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

The tool exists because NaN and Infinity are not valid JSON even though JavaScript can print them. A related trap is that deeply nested arrays can exhaust a recursive parser's stack.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx muraj input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Edge cases it handles

- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.
- Key order is not significant, so canonical output needs an explicit sort.
- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.

## FAQ

**Does it change my JSON documents?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams documents where the format allows, so memory stays roughly flat.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

NaN and Infinity are not valid JSON even though JavaScript can print them. Deeply nested arrays can exhaust a recursive parser's stack. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. Key order is not significant, so canonical output needs an explicit sort. A UTF-8 byte order mark before the first brace breaks many strict parsers. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.

## Example report

```
muraj: document 1: fix - NaN and Infinity are not valid JSON even though JavaScript c
muraj: document 2: warn - deeply nested arrays can exhaust a recursive parser's stack
muraj: document 3: fix - integers above 2^53 lose precision when parsed as IEEE-754 d
muraj: document 4: ok - key order is not significant, so canonical output needs an e
muraj: document 5: ok - a UTF-8 byte order mark before the first brace breaks many s
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
