/**
 * MGS-TB-12 — pure-JavaScript ZIP integrity verifier (Node side).
 *
 * Used by tests 15/16 (single ZIP export + integrity) to validate the
 * downloaded .zip WITHOUT third-party dependencies:
 *   - EOCD record present and well-formed
 *   - every central-directory entry matches a local header
 *   - CRC32 of each entry matches the stored value
 *   - payload bytes are identical to the source files
 *
 * Usage:
 *   const z = require("./zipInspect");
 *   const report = z.inspectZip("/path/to/file.zip", { expected: { "a.webp": Buffer.from("...") } });
 *   console.log(report.ok, report.entries);
 */
"use strict";
const fs = require("fs");

const EOCD_SIG = 0x06054b50;
const CEN_SIG = 0x02014b50;
const LOC_SIG = 0x04034b50;

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function inspectZip(filePath, opts) {
  const buf = fs.readFileSync(filePath);
  const expected = (opts && opts.expected) || {};
  const report = {
    file: filePath,
    size: buf.length,
    ok: false,
    eocdFound: false,
    entryCount: 0,
    entries: [],
    errors: []
  };

  // 1. find EOCD (scan backwards; comment length is the last field)
  let eocd = -1;
  for (let i = Math.max(0, buf.length - 65557); i < buf.length - 4; i++) {
    if (buf.readUInt32LE(i) === EOCD_SIG) { eocd = i; break; }
  }
  if (eocd < 0) { report.errors.push("EOCD signature not found"); return report; }
  report.eocdFound = true;

  const count = buf.readUInt16LE(eocd + 10);
  const cenSize = buf.readUInt32LE(eocd + 12);
  const cenOffset = buf.readUInt32LE(eocd + 16);
  report.entryCount = count;

  if (cenOffset + cenSize > buf.length) {
    report.errors.push(`central directory out of bounds (offset ${cenOffset}, size ${cenSize}, file ${buf.length})`);
    return report;
  }

  // 2. walk central directory
  let p = cenOffset;
  for (let i = 0; i < count; i++) {
    if (buf.readUInt32LE(p) !== CEN_SIG) {
      report.errors.push(`central entry ${i}: bad signature at ${p}`);
      return report;
    }
    const method = buf.readUInt16LE(p + 10);
    const crcStored = buf.readUInt32LE(p + 16);
    const compSize = buf.readUInt32LE(p + 20);
    const uncompSize = buf.readUInt32LE(p + 24);
    const nameLen = buf.readUint16LE(p + 28);
    const extraLen = buf.readUint16LE(p + 30);
    const commentLen = buf.readUint16LE(p + 32);
    const locOffset = buf.readUInt32LE(p + 42);
    const name = buf.slice(p + 46, p + 46 + nameLen).toString("utf8");
    p += 46 + nameLen + extraLen + commentLen;

    // 3. local header
    if (buf.readUInt32LE(locOffset) !== LOC_SIG) {
      report.errors.push(`entry ${name}: bad local header signature at ${locOffset}`);
      continue;
    }
    const lNameLen = buf.readUint16LE(locOffset + 26);
    const lExtraLen = buf.readUint16LE(locOffset + 28);
    const dataStart = locOffset + 30 + lNameLen + lExtraLen;
    const data = buf.slice(dataStart, dataStart + compSize);
    const crcActual = crc32(data);

    const entry = {
      name, method, crcStored, crcActual, crcMatch: crcStored === crcActual,
      compSize, uncompSize, dataLength: data.length, data
    };
    if (method !== 0 && method !== 8) entry.errors = ["unsupported compression method " + method];
    if (!entry.crcMatch) entry.errors = (entry.errors || []).concat(["CRC mismatch"]);
    if (data.length !== uncompSize) entry.errors = (entry.errors || []).concat(["size mismatch"]);
    if (expected[name] && !data.equals(expected[name])) {
      entry.errors = (entry.errors || []).concat(["payload bytes differ from source"]);
    }
    report.entries.push(entry);
  }

  report.ok = report.errors.length === 0 &&
    report.entries.length === count &&
    report.entries.every((e) => !e.errors || e.errors.length === 0);
  return report;
}

module.exports = { inspectZip, crc32 };
