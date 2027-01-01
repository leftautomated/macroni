// Regenerate the first-party Homebrew cask from the latest immutable public release.
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const repo = 'leftautomated/macroni'
const caskPath = new URL('../Casks/macroni.rb', import.meta.url)

async function get(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`)
  return response
}

export async function renderCask(release, download = get) {
  const tag = release.tag_name
  if (!/^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(tag) ||
      !release.immutable || release.draft || release.prerelease) {
    throw new Error('Expected an immutable, published stable release')
  }

  async function digest(arch) {
    const name = `macroni-${tag}-macos-${arch}.dmg`
    const url = `https://github.com/${repo}/releases/download/${tag}/${name}`
    const assets = release.assets.filter(asset => asset.name === name)
    if (assets.length !== 1 || assets[0].browser_download_url !== url ||
        assets[0].state !== 'uploaded' || !assets[0].size) {
      throw new Error(`Unexpected or missing asset: ${name}`)
    }
    const bytes = await (await download(url)).arrayBuffer()
    const hash = createHash('sha256').update(new Uint8Array(bytes)).digest('hex')
    if (bytes.byteLength !== assets[0].size || assets[0].digest !== `sha256:${hash}`) {
      throw new Error(`Release verification failed: ${name}`)
    }
    return hash
  }

  const [arm, intel] = await Promise.all([digest('arm64'), digest('x64')])
  return `cask "macroni" do
  arch arm: "arm64", intel: "x64"

  version "${tag.slice(1)}"
  sha256 arm:   "${arm}",
         intel: "${intel}"

  url "https://github.com/${repo}/releases/download/v#{version}/macroni-v#{version}-macos-#{arch}.dmg"
  name "Macroni"
  desc "Record and replay mouse and keyboard actions with visual triggers"
  homepage "https://www.macroni.app/"

  auto_updates true
  depends_on macos: :ventura

  app "Macroni.app"
end
`
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  if (args.length > 1 || !['--check', '--write'].includes(args[0])) {
    throw new Error('Use --check or --write')
  }
  const release = await (await get(`https://api.github.com/repos/${repo}/releases/latest`)).json()
  const content = await renderCask(release)
  if (args[0] === '--write') {
    await writeFile(caskPath, content)
  } else if (await readFile(caskPath, 'utf8') !== content) {
    throw new Error('Cask differs from the current public release')
  }
  console.log(`Verified both Mac disk images for ${release.tag_name}`)
}
