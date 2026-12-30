# takoh

takoh grew out of a script I kept copying between projects to handle comment lint in JSON documents.

takoh: compact json utility for comment lint (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Usage

```sh
npx takoh input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Second, integers above 2^53 lose precision when parsed as IEEE-754 doubles.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Deeply nested arrays can exhaust a recursive parser's stack.
- NaN and Infinity are not valid JSON even though JavaScript can print them.
- Key order is not significant, so canonical output needs an explicit sort.
- A UTF-8 byte order mark before the first brace breaks many strict parsers.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N documents |

## Limitations

It does not try to repair every malformed document; it reports what it cannot handle.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my JSON documents?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Small pull requests with a test case are welcome.

## Background

Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. Deeply nested arrays can exhaust a recursive parser's stack. NaN and Infinity are not valid JSON even though JavaScript can print them. Key order is not significant, so canonical output needs an explicit sort. A UTF-8 byte order mark before the first brace breaks many strict parsers.

## Example report

```
takoh: document 1: ok - duplicate object keys are legal per RFC 8259 but most parser
takoh: document 2: ok - integers above 2^53 lose precision when parsed as IEEE-754 d
takoh: document 3: fix - deeply nested arrays can exhaust a recursive parser's stack
takoh: document 4: fix - NaN and Infinity are not valid JSON even though JavaScript c
takoh: document 5: ok - key order is not significant, so canonical output needs an e
takoh: document 6: fix - a UTF-8 byte order mark before the first brace breaks many s
takoh: document 7: fix - duplicate object keys are legal per RFC 8259 but most parser
takoh: document 8: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
takoh: document 9: warn - deeply nested arrays can exhaust a recursive parser's stack
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
