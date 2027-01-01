import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { renderCask } from './update-homebrew.mjs'

const tag = 'v1.2.3'
const root = `https://github.com/leftautomated/macroni/releases/download/${tag}/`
const digest = text => createHash('sha256').update(text).digest('hex')
const assets = ['x64', 'arm64'].map(arch => {
  const name = `macroni-${tag}-macos-${arch}.dmg`
  return {
    name, state: 'uploaded', browser_download_url: root + name,
    size: name.length, digest: `sha256:${digest(name)}`,
  }
})
const release = { tag_name: tag, immutable: true, draft: false, prerelease: false, assets }
const download = url => new Response(url.slice(root.length))

test('pins the two platforms regardless of asset order', async () => {
  const cask = await renderCask(release, download)
  assert.ok(cask.includes('version "1.2.3"'))
  assert.ok(cask.includes(`arm:   "${digest(assets[1].name)}"`))
  assert.ok(cask.includes(`intel: "${digest(assets[0].name)}"`))
  assert.ok(cask.includes('app "Macroni.app"'))
})

test('rejects mutable, private, prerelease or malformed releases', async () => {
  for (const change of [{ immutable: false }, { draft: true }, { prerelease: true }, { tag_name: 'latest' }]) {
    await assert.rejects(renderCask({ ...release, ...change }, download), /immutable/)
  }
})

test('rejects missing, ambiguous or redirected assets and incorrect bytes', async () => {
  const [intel, arm] = assets
  for (const entries of [[arm], [intel, arm, arm], [intel, { ...arm, browser_download_url: 'https://example.org' }]]) {
    await assert.rejects(renderCask({ ...release, assets: entries }, download), /Unexpected or missing/)
  }
  await assert.rejects(renderCask(release, () => new Response('changed')), /verification failed/)
})
