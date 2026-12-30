# ravaw

ravaw checks checksums and digests for merkle map problems and prints a short, stable report you can diff in CI.

ravaw: compact hash utility for merkle map (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Usage

```sh
npx ravaw input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because SRI strings prefix the algorithm name, which plain digests lack. A related trap is that line-ending conversion changes the hash of a text file.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Base64 and base64url encodings differ in two characters and padding.
- The same file hashed in text mode on Windows can differ.
- Truncated digests are common in UIs but weaker.
- Hex digests may be upper or lower case for the same value.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N digests |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

SRI strings prefix the algorithm name, which plain digests lack. Line-ending conversion changes the hash of a text file. Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ. Truncated digests are common in UIs but weaker. Hex digests may be upper or lower case for the same value.

## Example report

```
ravaw: digest 1: fix - SRI strings prefix the algorithm name, which plain digests l
ravaw: digest 2: ok - line-ending conversion changes the hash of a text file
ravaw: digest 3: warn - base64 and base64url encodings differ in two characters and 
ravaw: digest 4: warn - the same file hashed in text mode on Windows can differ
ravaw: digest 5: warn - truncated digests are common in UIs but weaker
ravaw: digest 6: ok - hex digests may be upper or lower case for the same value
ravaw: digest 7: warn - SRI strings prefix the algorithm name, which plain digests l
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
