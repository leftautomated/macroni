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
