import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  unlinkSync,
  lstatSync,
} from 'node:fs'
import { resolve, join } from 'node:path'
import assert from 'node:assert/strict'

const pages = resolve('../instance-1419-pages')
const folder = 'pr-preview/afterlight'
const destination = join(pages, folder)
const git = (cwd, ...args) =>
  execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
const source = (...args) => git('.', ...args)
const site = (...args) => git(pages, ...args)
const origin = 'git@github.com:s-soltys/instance-1419.git'
assert.equal(source('branch', '--show-current'), 'afterlight')
assert.equal(source('remote', 'get-url', 'origin'), origin)
assert.equal(
  source('status', '--porcelain'),
  '',
  'Commit changes before publishing',
)
const sha = source('rev-parse', 'HEAD')
assert.equal(
  source('ls-remote', 'origin', 'refs/heads/afterlight').split(/\s/)[0],
  sha,
  'Push the tested source to afterlight first',
)
if (!existsSync(pages))
  source(
    'clone',
    '--branch',
    'gh-pages',
    '--single-branch',
    '--depth=1',
    origin,
    pages,
  )
assert.equal(site('remote', 'get-url', 'origin'), origin)
assert.equal(site('branch', '--show-current'), 'gh-pages')
assert.equal(
  site('status', '--porcelain'),
  '',
  'Pages checkout contains local changes',
)
site('pull', '--ff-only', 'origin', 'gh-pages')
assert.equal(site('rev-parse', 'HEAD'), site('rev-parse', 'FETCH_HEAD'))
for (const path of ['pr-preview', folder, folder + '/assets']) {
  const target = join(pages, path)
  if (existsSync(target)) assert(lstatSync(target).isDirectory())
}
const version = join(destination, 'release.json')
if (existsSync(destination))
  assert(existsSync(version), 'Unexpected existing site')
const previous = existsSync(version)
  ? JSON.parse(readFileSync(version, 'utf8'))
  : { assets: [] }
const assets = readdirSync('web-dist/assets')
mkdirSync(destination, { recursive: true })
cpSync('web-dist', destination, { recursive: true })
// Keep the previous HTML's media available during the CDN cache transition.
const keep = new Set([...assets, ...previous.assets])
for (const f of readdirSync(join(destination, 'assets')))
  if (!keep.has(f)) unlinkSync(join(destination, 'assets', f))
writeFileSync(version, JSON.stringify({ sha, assets }, null, 2) + '\n')
site('add', '--', folder)
const changes = site('diff', '--cached', '--name-only')
if (changes) {
  assert(changes.split('\n').every((f) => f.startsWith(folder + '/')))
  site('commit', '-m', 'Publish Afterlight ' + sha.slice(0, 10), '--', folder)
  site('push', 'origin', 'HEAD:gh-pages')
}
console.log('https://s-soltys.github.io/instance-1419/' + folder + '/  ' + sha)
