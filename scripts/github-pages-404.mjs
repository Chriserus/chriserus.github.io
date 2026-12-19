import { copyFile, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const fromDir = path.join(dist, '404', 'index.html');
const fromFile = path.join(dist, '404.html');
const target = path.join(dist, '404.html');

async function exists(file) {
  try {
    await access(file, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

if (await exists(fromDir) && !(await exists(fromFile))) {
  await copyFile(fromDir, target);
  console.log('Copied dist/404/index.html → dist/404.html for GitHub Pages');
}
