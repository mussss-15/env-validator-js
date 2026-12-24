#!/usr/bin/env node
"use strict";

const fs = require("node:fs");

function usage() {
  console.log(`Usage: node env-validator.js <required-keys.txt|.env.example>

Verify that required environment variable keys are defined and non-empty in process.env.`);
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h") || args.length === 0) {
  usage();
  process.exit(args.length === 0 ? 1 : 0);
}

const lines = fs.readFileSync(args[0], "utf8").split(/\r?\n/);
const required = [];
for (const line of lines) {
  const s = line.trim();
  if (!s || s.startsWith("#")) continue;
  const key = s.split("=", 1)[0].replace(/^export\s+/, "").trim();
  if (key) required.push(key);
}

const missing = required.filter((k) => !process.env[k]);
if (missing.length) {
  console.error("Missing required environment variables:");
  for (const k of missing) console.error(`  - ${k}`);
  process.exit(1);
}
console.log(`OK: all ${required.length} required variables are set.`);
