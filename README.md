# Reverse the lines of a file

Node 22 program that writes a text file's lines in reverse order, byte for byte; reads the only file in /input, writes the answer to /output.

Run: `node main.ts` (harness mounts /input and /output)

## How it works

The program works on the raw bytes and never decodes the text. Only the LF byte ends a line: a CR inside a line, a byte-order mark, NUL and every other character some reader takes for a line's end are ordinary content and move with their line exactly as they stood. A newline at the end of the file ends its last line, so no empty line follows it; a last line with no newline is a line all the same and gets one in the answer; an empty file gives an empty answer. The line starts are recorded in one pass, then the lines are copied back to front into a single pre-sized buffer, each followed by one LF, and written with `writeFileSync` so the answer is on disk before the program ends.

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/clealove4396/makefun-reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/clealove4396/makefun-reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
