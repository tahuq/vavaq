# hujum

hujum grew out of a script I kept copying between projects to handle word report in Markdown files.

hujum: compact md utility for word report (typescript)


## Links

- [Releases](https://github.com/tahuq/vavaq/releases) and [wiki](https://github.com/tahuq/vavaq/wiki)

## Why

The tool exists because setext headings (underlined with === or ---) are easy to miss with a regex. A related trap is that heading anchors differ between renderers when titles contain punctuation or emoji.

## Usage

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

## Edge cases it handles

- HTML blocks inside Markdown switch the parser into a different mode.
- Trailing double spaces create hard line breaks that editors often strip.
- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

## Install

```sh
npm install github:tahuq/vavaq
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N files |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Setext headings (underlined with === or ---) are easy to miss with a regex. Heading anchors differ between renderers when titles contain punctuation or emoji. HTML blocks inside Markdown switch the parser into a different mode. Trailing double spaces create hard line breaks that editors often strip. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Fenced code blocks can use backticks or tildes, and the fence length matters.

## Example report

```
hujum: file 1: warn - setext headings (underlined with === or ---) are easy to mis
hujum: file 2: ok - heading anchors differ between renderers when titles contain
hujum: file 3: fix - HTML blocks inside Markdown switch the parser into a differe
hujum: file 4: fix - trailing double spaces create hard line breaks that editors 
hujum: file 5: warn - CommonMark and GitHub Flavored Markdown disagree on some lis
hujum: file 6: ok - fenced code blocks can use backticks or tildes, and the fenc
hujum: file 7: warn - setext headings (underlined with === or ---) are easy to mis
hujum: file 8: warn - heading anchors differ between renderers when titles contain
hujum: file 9: warn - HTML blocks inside Markdown switch the parser into a differe
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
