# Using qavun

This usage guide shows how to run qavun on checksums and digests, from a one-off blake map check to a step in a CI job.

```sh
npx qavun input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N digests |
| `--fix` | write a corrected copy next to the input |
