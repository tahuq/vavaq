# sobos

sobos checks cron schedules for window sort problems and prints a short, stable report you can diff in CI.

sobos: compact cron utility for window sort (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx sobos input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |

## Why

The tool exists because @reboot and other macros are not portable across schedulers. A related trap is that day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Edge cases it handles

- Some implementations accept seconds as a sixth field and others reject it.
- Time zones must be explicit or the host clock decides.
- Quiet hours spanning midnight need wrap-around logic.

## FAQ

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Small pull requests with a test case are welcome.

## Background

@reboot and other macros are not portable across schedulers. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it. Time zones must be explicit or the host clock decides. Quiet hours spanning midnight need wrap-around logic. Daylight-saving transitions can skip or repeat a scheduled hour.

## Example report

```
sobos: expression 1: ok - @reboot and other macros are not portable across schedulers
sobos: expression 2: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
sobos: expression 3: fix - some implementations accept seconds as a sixth field and oth
sobos: expression 4: fix - time zones must be explicit or the host clock decides
sobos: expression 5: ok - quiet hours spanning midnight need wrap-around logic
sobos: expression 6: fix - daylight-saving transitions can skip or repeat a scheduled h
sobos: expression 7: fix - @reboot and other macros are not portable across schedulers
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
