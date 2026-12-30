# joxad

joxad grew out of a script I kept copying between projects to handle ref map in JSON documents.

joxad: compact json utility for ref map (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

Two details cause most bugs here. First, integers above 2^53 lose precision when parsed as IEEE-754 doubles. Second, a UTF-8 byte order mark before the first brace breaks many strict parsers.

## Usage

```sh
npx joxad input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- NaN and Infinity are not valid JSON even though JavaScript can print them.
- Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.
- Key order is not significant, so canonical output needs an explicit sort.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N documents |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Integers above 2^53 lose precision when parsed as IEEE-754 doubles. A UTF-8 byte order mark before the first brace breaks many strict parsers. NaN and Infinity are not valid JSON even though JavaScript can print them. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Key order is not significant, so canonical output needs an explicit sort. Deeply nested arrays can exhaust a recursive parser's stack.

## Example report

```
joxad: document 1: ok - integers above 2^53 lose precision when parsed as IEEE-754 d
joxad: document 2: warn - a UTF-8 byte order mark before the first brace breaks many s
joxad: document 3: fix - NaN and Infinity are not valid JSON even though JavaScript c
joxad: document 4: fix - duplicate object keys are legal per RFC 8259 but most parser
joxad: document 5: warn - key order is not significant, so canonical output needs an e
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

joxad only handles ref map for JSON documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
