// macOS helper for connecting the script. Never prints the secret.
//   node apps-script/setup.mjs secret   creates MAIL_SCRIPT_SECRET if missing and copies it
//   node apps-script/setup.mjs url      saves the copied web app URL as MAIL_SCRIPT_URL
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const file = process.env.ENV_FILE ?? new URL('../.env.local', import.meta.url);
const env = readFileSync(file, 'utf8');
const save = (name, value) => {
  const line = `${name}="${value}"`;
  const pattern = new RegExp(`^${name}=.*$`, 'm');
  writeFileSync(file, pattern.test(env) ? env.replace(pattern, () => line) : `${env.trimEnd()}\n${line}\n`);
};

if (process.argv[2] === 'secret') {
  const existing = env.match(/^MAIL_SCRIPT_SECRET="?([\w-]+)"?\s*$/m)?.[1];
  const secret = existing ?? randomBytes(32).toString('hex');
  if (!existing) save('MAIL_SCRIPT_SECRET', secret);
  execFileSync('pbcopy', { input: secret });
  console.log('SAVED. The secret code is on your clipboard: paste it into Apps Script now.');
} else if (process.argv[2] === 'url') {
  const url = execFileSync('pbpaste', { encoding: 'utf8' }).trim();
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) {
    console.log('NOT SAVED: copy the Web app URL first. It starts with https://script.google.com/macros/s/ and ends with /exec');
    process.exit(1);
  }
  save('MAIL_SCRIPT_URL', url);
  console.log('SAVED');
} else {
  console.log('Use: node apps-script/setup.mjs secret | url');
  process.exit(1);
}
