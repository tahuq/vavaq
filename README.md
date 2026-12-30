# nopoh

This repository holds nopoh, a dependency-free TypeScript helper that makes next summary on cron schedules predictable.

nopoh: compact cron utility for next summary (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: day-of-month and day-of-week are OR-ed in classic cron, not AND-ed, and daylight-saving transitions can skip or repeat a scheduled hour.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx nopoh input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- Quiet hours spanning midnight need wrap-around logic.
- Time zones must be explicit or the host clock decides.
- Some implementations accept seconds as a sixth field and others reject it.
- @reboot and other macros are not portable across schedulers.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It does not try to repair every malformed expression; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Daylight-saving transitions can skip or repeat a scheduled hour. Quiet hours spanning midnight need wrap-around logic. Time zones must be explicit or the host clock decides. Some implementations accept seconds as a sixth field and others reject it. @reboot and other macros are not portable across schedulers.

## Example report

```
nopoh: expression 1: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
nopoh: expression 2: ok - daylight-saving transitions can skip or repeat a scheduled h
nopoh: expression 3: warn - quiet hours spanning midnight need wrap-around logic
nopoh: expression 4: ok - time zones must be explicit or the host clock decides
nopoh: expression 5: ok - some implementations accept seconds as a sixth field and oth
nopoh: expression 6: fix - @reboot and other macros are not portable across schedulers
nopoh: expression 7: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
