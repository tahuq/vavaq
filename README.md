# resur

This repository holds resur, a dependency-free TypeScript helper that makes next lint on cron schedules predictable.

resur: compact cron utility for next lint (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx resur input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |

## Why

The tool exists because day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. A related trap is that some implementations accept seconds as a sixth field and others reject it.

## Edge cases it handles

- Time zones must be explicit or the host clock decides.
- Quiet hours spanning midnight need wrap-around logic.
- @reboot and other macros are not portable across schedulers.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it. Time zones must be explicit or the host clock decides. Quiet hours spanning midnight need wrap-around logic. @reboot and other macros are not portable across schedulers. Daylight-saving transitions can skip or repeat a scheduled hour.

## Example report

```
resur: expression 1: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
resur: expression 2: warn - some implementations accept seconds as a sixth field and oth
resur: expression 3: fix - time zones must be explicit or the host clock decides
resur: expression 4: warn - quiet hours spanning midnight need wrap-around logic
resur: expression 5: ok - @reboot and other macros are not portable across schedulers
resur: expression 6: fix - daylight-saving transitions can skip or repeat a scheduled h
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

resur only handles next lint for cron schedules. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
