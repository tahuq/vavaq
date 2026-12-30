# fugoh

This repository holds fugoh, a dependency-free TypeScript helper that makes url lint on environment files predictable.

fugoh: compact env utility for url lint (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Usage

```sh
npx fugoh input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: duplicate keys silently override earlier ones, and variable expansion like ${VAR} is loader-specific.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Secrets end up in .env files that get committed.
- Export prefixes are accepted by some loaders and not others.
- .env files have no single standard for quoting or escaping.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N variables |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## FAQ

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific. Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled.

## Example report

```
fugoh: variable 1: fix - duplicate keys silently override earlier ones
fugoh: variable 2: fix - variable expansion like ${VAR} is loader-specific
fugoh: variable 3: fix - secrets end up in .env files that get committed
fugoh: variable 4: ok - export prefixes are accepted by some loaders and not others
fugoh: variable 5: fix - .env files have no single standard for quoting or escaping
fugoh: variable 6: warn - multi-line values need quotes and are often mishandled
fugoh: variable 7: fix - duplicate keys silently override earlier ones
fugoh: variable 8: warn - variable expansion like ${VAR} is loader-specific
fugoh: variable 9: warn - secrets end up in .env files that get committed
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
