# xafed

xafed checks cron schedules for dow trace problems and prints a short, stable report you can diff in CI.

xafed: compact cron utility for dow trace (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx xafed input.cron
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
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N expressions |

## Why

Two details cause most bugs here. First, quiet hours spanning midnight need wrap-around logic. Second, daylight-saving transitions can skip or repeat a scheduled hour.

## Edge cases it handles

- Time zones must be explicit or the host clock decides.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- @reboot and other macros are not portable across schedulers.

## FAQ

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Quiet hours spanning midnight need wrap-around logic. Daylight-saving transitions can skip or repeat a scheduled hour. Time zones must be explicit or the host clock decides. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. @reboot and other macros are not portable across schedulers. Some implementations accept seconds as a sixth field and others reject it.

## Example report

```
xafed: expression 1: fix - quiet hours spanning midnight need wrap-around logic
xafed: expression 2: fix - daylight-saving transitions can skip or repeat a scheduled h
xafed: expression 3: ok - time zones must be explicit or the host clock decides
xafed: expression 4: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
xafed: expression 5: warn - @reboot and other macros are not portable across schedulers
xafed: expression 6: warn - some implementations accept seconds as a sixth field and oth
xafed: expression 7: fix - quiet hours spanning midnight need wrap-around logic
xafed: expression 8: ok - daylight-saving transitions can skip or repeat a scheduled h
xafed: expression 9: fix - time zones must be explicit or the host clock decides
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
