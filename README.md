# sosal

sosal checks checksums and digests for crc32 count problems and prints a short, stable report you can diff in CI.

sosal: compact hash utility for crc32 count (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

The tool exists because line-ending conversion changes the hash of a text file. A related trap is that truncated digests are common in UIs but weaker.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx sosal input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N digests |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- The same file hashed in text mode on Windows can differ.
- SRI strings prefix the algorithm name, which plain digests lack.
- Base64 and base64url encodings differ in two characters and padding.
- Hex digests may be upper or lower case for the same value.

## FAQ

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Line-ending conversion changes the hash of a text file. Truncated digests are common in UIs but weaker. The same file hashed in text mode on Windows can differ. SRI strings prefix the algorithm name, which plain digests lack. Base64 and base64url encodings differ in two characters and padding. Hex digests may be upper or lower case for the same value.

## Example report

```
sosal: digest 1: ok - line-ending conversion changes the hash of a text file
sosal: digest 2: fix - truncated digests are common in UIs but weaker
sosal: digest 3: ok - the same file hashed in text mode on Windows can differ
sosal: digest 4: fix - SRI strings prefix the algorithm name, which plain digests l
sosal: digest 5: fix - base64 and base64url encodings differ in two characters and 
sosal: digest 6: fix - hex digests may be upper or lower case for the same value
sosal: digest 7: ok - line-ending conversion changes the hash of a text file
sosal: digest 8: ok - truncated digests are common in UIs but weaker
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
