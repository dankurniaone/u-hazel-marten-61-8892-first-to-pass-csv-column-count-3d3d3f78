// Count CSV fields per line with the brief's scanner, byte by byte.
// Only three bytes matter: LF (10) ends a line, '"' (34) toggles the
// quoted flag, and ',' (44) outside quotes starts a new field. A doubled
// quote while inside quotes is one literal quote and keeps the flag on.
// Every other byte, including the bytes of multi-byte UTF-8 characters,
// a BOM, and NUL, is ordinary field content, so no decoding is needed.
const fs = require("fs");

const inDir = process.env.INPUT_DIR || "/input";
const outDir = process.env.OUTPUT_DIR || "/output";
const name = fs.readdirSync(inDir).find((f) => f.endsWith(".in"));
const buf = fs.readFileSync(inDir + "/" + name);

// One count per line. The rules cap the answer at 1,048,576 bytes, so
// that much room always fits it. Sizing from the input would not: a file
// of empty lines answers two bytes ("1\n") for every input byte.
const out = Buffer.allocUnsafe(1048576 + 16);
let o = 0;
let fields = 1;
let quoted = false;

for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b === 10) {
    // Write the decimal count and its LF.
    if (fields < 10) {
      out[o++] = 48 + fields;
    } else if (fields < 100) {
      out[o++] = 48 + ((fields / 10) | 0);
      out[o++] = 48 + (fields % 10);
    } else if (fields < 1000) {
      out[o++] = 48 + ((fields / 100) | 0);
      out[o++] = 48 + (((fields / 10) | 0) % 10);
      out[o++] = 48 + (fields % 10);
    } else {
      const s = String(fields);
      for (let j = 0; j < s.length; j++) out[o++] = s.charCodeAt(j);
    }
    out[o++] = 10;
    fields = 1;
    quoted = false;
  } else if (b === 34) {
    if (quoted && buf[i + 1] === 34) {
      i++; // doubled quote inside quotes: literal, flag stays on
    } else {
      quoted = !quoted;
    }
  } else if (b === 44 && !quoted) {
    fields++;
  }
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", out.subarray(0, o));
