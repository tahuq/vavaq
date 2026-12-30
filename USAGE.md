# Using ravaw

This usage guide shows how to run ravaw on checksums and digests, from a one-off merkle map check to a step in a CI job.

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

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N digests |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
