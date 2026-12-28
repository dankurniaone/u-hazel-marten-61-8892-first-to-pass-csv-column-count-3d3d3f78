[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/dankurniaone/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/dankurniaone/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

# First to pass: CSV column count

Entry for the [First to pass: CSV column count](https://make.fun/competitions/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78) bounty on [make.fun](https://make.fun). It reads the one file in `/input` and writes one field count per line to the matching file in `/output`.

## How it counts

The program walks the input as raw bytes and watches for three of them. A line feed ends a line and resets the count. A double quote toggles the quoted flag, except that a doubled double quote inside quotes is a literal quote and leaves the flag on. A comma outside quotes starts a new field, so a line's count is one plus its outside-quote commas.

Working on bytes means nothing gets decoded. The bytes of a multi-byte character, a byte-order mark, and a NUL byte are all just field content, and only an LF can end a line, so characters like U+2028 stay inside their line where they belong. An empty line still counts as one field, including a last line that is empty.

Counts go into a fixed output buffer sized to the largest answer the rules allow. That sizing matters for a file of empty lines, where the answer is twice the size of the input.

## Run it

```sh
node main.ts
```

It expects the input under `/input` and writes to `/output`, as the bounty harness sets up. `INPUT_DIR` and `OUTPUT_DIR` can point it elsewhere for local runs.
