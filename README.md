# Macroni

**Macroni is a no-code desktop macro recorder for mouse and keyboard automation.**
Record a repetitive desktop task, review its inputs on a visual timeline, and
replay it without writing a script. On macOS, build visual macros
that respond to on-screen text, images or colors.

[Download Macroni](https://www.macroni.app/download) ·
[Learn how it works](https://www.macroni.app/learn) ·
[Changelog](https://www.macroni.app/changelog)

## Platforms

| Platform | Supported use |
| --- | --- |
| macOS 13+ (Intel and Apple silicon) | Input recording and replay, screen video, and live text, image and color triggers |
| Windows 11 x64 | Input recording and replay, screen video, and optional OCR for saved recordings |
| Linux x64 (X11) | Input recording and replay only. Available as an AppImage or .deb package |

Macroni is a desktop beta. Recording and playback are local to your device.
Read about [privacy and recording](https://www.macroni.app/privacy).

## Install on Mac with Homebrew

Macroni runs on macOS 13 or later. This repository also serves as
[LeftAutomated’s Homebrew tap](https://docs.brew.sh/Taps). Homebrew picks
the Apple silicon or Intel disk image and checks its SHA-256 digest.

For a fresh installation, review the [cask](Casks/macroni.rb), then add this
repository and install Macroni. If you already installed Macroni from a disk
image, use Settings → Software Update in the app to keep that copy current.

```sh
brew tap leftautomated/macroni https://github.com/leftautomated/macroni.git
brew install --cask leftautomated/macroni/macroni
```

If Homebrew asks for trust, review the cask first. To trust only this cask,
run `brew trust --cask leftautomated/macroni/macroni` and repeat the install
command. Open Macroni from Applications and follow the
[Mac permissions guide](https://www.macroni.app/macro-recorder/mac).

## Learn Macroni

- [Compare desktop recording features and keyboard shortcuts](https://www.macroni.app/macro-recorder#which-features-work-on-each-platform)
- [Choose a Mac installer and set up recording permissions](https://www.macroni.app/macro-recorder/mac)
- [Test a recording by typing a sample word and checking the result](https://www.macroni.app/guides/record-and-replay#test-a-recording)
- [Try the built-in auto clicker on a click counter](https://www.macroni.app/auto-clicker#count-test-clicks)
- [Watch Studio attach a recorded click to “Export finished”](https://www.macroni.app/guides/ocr-automation#demo)
- [Watch Studio connect two screen-aware rules](https://www.macroni.app/screen-aware-automation#demo)
- [Check Linux X11 support and choose an installer](https://www.macroni.app/macro-recorder/linux)
- [Compare TinyTask, AutoHotkey and Keyboard Maestro](https://www.macroni.app/learn)

## Signed releases

This repository hosts signed desktop releases and update metadata for Macroni.
Download the latest version from [Releases](https://github.com/leftautomated/macroni/releases/latest).
The application source is maintained privately.

## Release contract

The manually dispatched `Validate source` workflow checks an exact private
source commit before it can be tagged for release. It runs frontend lint,
typecheck, tests and coverage; Rust formatting, Clippy, tests, coverage and
mutation testing across five deterministic Linux shards; and the test suite on
macOS, Windows, and Linux. Keeping
these release gates in this public repository avoids consuming private
repository Actions minutes without exposing the source or its read-only deploy
key.

The `Release` workflow accepts a `v`-prefixed tag from the private source
repository. It:

1. validates version and changelog metadata and runs the frontend quality gates;
2. creates or resets one draft release for that tag;
3. builds and signs macOS arm64/x64, Windows x64, and Linux x64 in parallel;
4. submits each outer macOS DMG for notarization, staples its ticket, and runs
   Gatekeeper assessment;
5. verifies the exact 14 build assets, then centrally creates `latest.json`
   with all supported updater platform keys.

The build workflow never publishes the release. After the `finalize` job is
green, dispatch `Promote release`, confirm permanent publication, and approve
the protected `release-promotion` environment. Promotion re-verifies the draft,
publishes it under GitHub release immutability, then idempotently projects its
public metadata into Convex.

Signing credentials remain in this repository's `release` environment. The
private source deploy key is read-only. GitHub Actions dependencies are pinned
to full commit SHAs, and no signing secret is copied to the website, Vercel, or
Convex. The separate promotion environment contains only the release-ingestion
token and URL.

## Maintaining the Homebrew cask

After promoting a release, run `node scripts/update-homebrew.mjs --write`
with Node.js 22 or later. This downloads both Mac disk images from the latest
immutable release and checks their lengths and SHA-256 digests against GitHub.
Run `node scripts/update-homebrew.mjs --check` and
`node --test scripts/update-homebrew.test.mjs`. Review the version, minimum
macOS requirement, app name and both hashes, then commit the updated
`Casks/macroni.rb`. The script never pushes or publishes a release.
