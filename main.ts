// Reverse the lines of a file, byte for byte.
//
// Only one byte matters: LF (10), the line separator. LF is ASCII, and
// UTF-8 multi-byte sequences never contain ASCII bytes, so scanning the
// raw bytes is exact for any valid UTF-8 input. Nothing is decoded,
// trimmed or repaired: a CR inside a line, a BOM (U+FEFF), NUL, VT, FF,
// U+0085, U+2028 and U+2029 are ordinary content bytes and move with
// their line exactly as they stood.
//
// Line splitting, per the rules:
//   - a newline ends a line; a newline at the end of the file ends its
//     last line and no further empty line follows it;
//   - a last line with no newline after it is a line all the same;
//   - an empty file has no lines and gives an empty answer;
//   - empty lines anywhere are real lines.
// So "a\n\n" is the lines "a" and "", "\n" is one empty line, and
// "a\nb" and "a\nb\n" are both the lines "a" and "b".
//
// Output: the lines in reverse order, each followed by a single LF,
// the last one included. The answer is as long as the input, or one
// byte longer when the input has no newline at its end.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const LF = 10;

// The server harness mounts /input and /output and starts the program
// with no argument; grade-local's process driver passes
// MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR instead (a container sets
// them to /input and /output). Read each variable and fall back to
// /input or /output where it is unset.
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

for (const name of readdirSync(inputDir)) {
  const data = readFileSync(inputDir + "/" + name);
  const length = data.length;

  // Start offset of every line. A LF at the very end of the file ends
  // the last line, so it starts no new one; every other LF starts the
  // next line at the byte after it.
  const starts: number[] = [];
  if (length > 0) {
    starts.push(0);
    for (let i = 0; i < length; i++) {
      if (data[i] === LF && i + 1 < length) {
        starts.push(i + 1);
      }
    }
  }

  const endsWithNewline = length > 0 && data[length - 1] === LF;
  const out = Buffer.alloc(length === 0 ? 0 : length + (endsWithNewline ? 0 : 1));

  // Copy the lines back to front into one pre-sized buffer, each
  // followed by LF. A line's content runs from its start to just
  // before the LF that ends it (or to the end of the file for a last
  // line with no newline).
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    const end =
      k + 1 < starts.length
        ? starts[k + 1] - 1
        : endsWithNewline
          ? length - 1
          : length;
    if (end > start) {
      data.copy(out, pos, start, end);
      pos += end - start;
    }
    out[pos] = LF;
    pos++;
  }

  // writeFileSync: the answer is fully written before the program
  // ends; no process.exit() racing an unfinished write. Nothing is
  // printed to standard output.
  writeFileSync(outputDir + "/" + name.slice(0, -3) + ".out", out);
}
