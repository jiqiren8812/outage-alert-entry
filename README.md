# The Funniest Three-Word Production Outage Alert

[![make.fun](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/jiqiren8812/outage-alert-entry/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/jiqiren8812/outage-alert-entry/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

An entry for the make.fun bounty [The Funniest Three-Word Production Outage Alert](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318).

## Task

Write a Node.js 22 program, using only the standard library and no network, that writes a single line of UTF-8 text (1–140 characters) to `/output/entry.txt`. The line is a three-word production outage alert followed by a short parenthetical reason. For local testing, the `MAKEFUN_OUTPUT_DIR` environment variable overrides the output directory; when it is unset, `/output` is used, and the output directory is created if it does not exist.

## Approach

The entry is one sentence, kept as short and sharp as the format allows:

```text
Nobody Touched Prod (the deploy log disagrees)
```

Exactly three words precede the parenthesis. The alert is the classic incident-room denial, and the parenthetical does not explain it — it contradicts it with deploy evidence, personifying the log as the one witness who will not go along with the story. No extra explanation is added, since length earns nothing here.

The program itself is deliberately minimal: it creates the output directory if needed and writes the sentence as UTF-8 with no trailing newline, so the file is exactly one line of 46 bytes.

## Running the entrypoint

With Node.js 22.18 or later (on Node 22.6–22.17 use `node --experimental-strip-types main.ts`):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Output:

```text
Nobody Touched Prod (the deploy log disagrees)
```

With `MAKEFUN_OUTPUT_DIR` unset, the program writes to `/output/entry.txt`, as the grader mounts it.

## License

MIT. See [LICENSE](LICENSE).
