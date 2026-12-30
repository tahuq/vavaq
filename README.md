# qavun

qavun is a small TypeScript tool for blake map on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

qavun: compact hash utility for blake map (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx qavun input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N digests |
| `--fix` | write a corrected copy next to the input |

## Why

The tool exists because hex digests may be upper or lower case for the same value. A related trap is that base64 and base64url encodings differ in two characters and padding.

## Edge cases it handles

- Line-ending conversion changes the hash of a text file.
- Truncated digests are common in UIs but weaker.
- The same file hashed in text mode on Windows can differ.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Hex digests may be upper or lower case for the same value. Base64 and base64url encodings differ in two characters and padding. Line-ending conversion changes the hash of a text file. Truncated digests are common in UIs but weaker. The same file hashed in text mode on Windows can differ. SRI strings prefix the algorithm name, which plain digests lack.

## Example report

```
qavun: digest 1: ok - hex digests may be upper or lower case for the same value
qavun: digest 2: warn - base64 and base64url encodings differ in two characters and 
qavun: digest 3: fix - line-ending conversion changes the hash of a text file
qavun: digest 4: ok - truncated digests are common in UIs but weaker
qavun: digest 5: fix - the same file hashed in text mode on Windows can differ
qavun: digest 6: fix - SRI strings prefix the algorithm name, which plain digests l
qavun: digest 7: ok - hex digests may be upper or lower case for the same value
qavun: digest 8: warn - base64 and base64url encodings differ in two characters and 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
