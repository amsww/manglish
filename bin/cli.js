#!/usr/bin/env node
import { toMalayalam } from '../src/index.js';

const args = process.argv.slice(2);
if (args.length) {
  console.log(toMalayalam(args.join(' ')));
} else {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => (input += chunk));
  process.stdin.on('end', () => process.stdout.write(toMalayalam(input)));
}
