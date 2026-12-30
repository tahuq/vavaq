# safif

safif grew out of a script I kept copying between projects to handle quiet stats in cron schedules.

safif: compact cron utility for quiet stats (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Usage

```sh
npx safif input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, time zones must be explicit or the host clock decides. Second, quiet hours spanning midnight need wrap-around logic.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Some implementations accept seconds as a sixth field and others reject it.
- Daylight-saving transitions can skip or repeat a scheduled hour.
- @reboot and other macros are not portable across schedulers.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N expressions |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

Time zones must be explicit or the host clock decides. Quiet hours spanning midnight need wrap-around logic. Some implementations accept seconds as a sixth field and others reject it. Daylight-saving transitions can skip or repeat a scheduled hour. @reboot and other macros are not portable across schedulers. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Example report

```
safif: expression 1: fix - time zones must be explicit or the host clock decides
safif: expression 2: ok - quiet hours spanning midnight need wrap-around logic
safif: expression 3: warn - some implementations accept seconds as a sixth field and oth
safif: expression 4: ok - daylight-saving transitions can skip or repeat a scheduled h
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
