# Using hujum

This usage guide shows how to run hujum on Markdown files, from a one-off word report check to a step in a CI job.

```sh
npx hujum input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N files |
