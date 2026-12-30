# nomot

nomot grew out of a script I kept copying between projects to handle toc summary in Markdown files.

nomot: compact md utility for toc summary (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

The tool exists because heading anchors differ between renderers when titles contain punctuation or emoji. A related trap is that HTML blocks inside Markdown switch the parser into a different mode.

## Usage

```sh
npx nomot input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Fenced code blocks can use backticks or tildes, and the fence length matters.
- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.
- Setext headings (underlined with === or ---) are easy to miss with a regex.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N files |

## Limitations

It does not try to repair every malformed file; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Heading anchors differ between renderers when titles contain punctuation or emoji. HTML blocks inside Markdown switch the parser into a different mode. Fenced code blocks can use backticks or tildes, and the fence length matters. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Setext headings (underlined with === or ---) are easy to miss with a regex. Trailing double spaces create hard line breaks that editors often strip.

## Example report

```
nomot: file 1: ok - heading anchors differ between renderers when titles contain
nomot: file 2: ok - HTML blocks inside Markdown switch the parser into a differe
nomot: file 3: ok - fenced code blocks can use backticks or tildes, and the fenc
nomot: file 4: warn - CommonMark and GitHub Flavored Markdown disagree on some lis
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

nomot only handles toc summary for Markdown files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
