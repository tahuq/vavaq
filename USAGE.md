# Using sosal

This usage guide shows how to run sosal on checksums and digests, from a one-off crc32 count check to a step in a CI job.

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
