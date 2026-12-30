# cohic

cohic now covers tuveneg, rasefon and fuvetep, and it is still the one small tool for this job that is easy to read and test.

cohic: compact cron utility for jitter stats (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Usage

```sh
npx cohic input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: quiet hours spanning midnight need wrap-around logic, and @reboot and other macros are not portable across schedulers.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Some implementations accept seconds as a sixth field and others reject it.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Daylight-saving transitions can skip or repeat a scheduled hour.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N expressions |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Quiet hours spanning midnight need wrap-around logic. @reboot and other macros are not portable across schedulers. Some implementations accept seconds as a sixth field and others reject it. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Daylight-saving transitions can skip or repeat a scheduled hour. Time zones must be explicit or the host clock decides.

## Example report

```
cohic: expression 1: fix - quiet hours spanning midnight need wrap-around logic
cohic: expression 2: warn - @reboot and other macros are not portable across schedulers
cohic: expression 3: fix - some implementations accept seconds as a sixth field and oth
cohic: expression 4: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
cohic: expression 5: warn - daylight-saving transitions can skip or repeat a scheduled h
cohic: expression 6: fix - time zones must be explicit or the host clock decides
cohic: expression 7: warn - quiet hours spanning midnight need wrap-around logic
cohic: expression 8: warn - @reboot and other macros are not portable across schedulers
cohic: expression 9: warn - some implementations accept seconds as a sixth field and oth
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. There is no configuration file, only flags.
