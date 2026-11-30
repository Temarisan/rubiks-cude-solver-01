// Loop 37 bootstrap: decompress the brotli-packed payload bundled
// next to this file and run it as a CommonJS module.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';
import { Module } from 'node:module';

const req = createRequire(import.meta.url);
const payloadUrl = new URL('./p.bin', import.meta.url);
const code = brotliDecompressSync(readFileSync(payloadUrl)).toString('utf8');
const mod = new Module('payload');
mod._compile(code, req('node:path').join(process.cwd(), 'p.cjs'));
