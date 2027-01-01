# Macroni mouse and keyboard macro recorder

**Macroni is a no-code mouse and keyboard macro recorder for Mac, Windows and Linux X11.**
The public beta is free to use with no account required. Future pricing may change.

Record clicks, scrolling and keystrokes, review the timeline in Studio and
replay the sequence from the toolbar. For repeated clicks at a fixed rate,
use the built-in [auto clicker](https://www.macroni.app/auto-clicker).
On macOS you can also [wait for a message to appear](https://www.macroni.app/guides/ocr-automation)
before clicking.

[Download Macroni](https://www.macroni.app/download) ·
[Learn how it works](https://www.macroni.app/learn) ·
[Changelog](https://www.macroni.app/changelog)

**Recorded an unwanted action?** Record a clean take before replaying.
In our [Linux AppImage trim test](https://www.macroni.app/guides/record-and-replay#does-trimming-prevent-an-unwanted-click),
Ctrl+R replayed a click beyond the saved end of the v0.1.18 Studio timeline.

**Using v0.1.17?** Update to [v0.1.18](https://github.com/leftautomated/macroni/releases/tag/v0.1.18)
or later before replaying a recording. In v0.1.17, replaying the shortcut
used to stop recording could start a new recording and capture later keystrokes.
Use Settings → Software Update or the download link above.

## Platforms

| Platform | Supported use |
| --- | --- |
| macOS 13+ (Intel and Apple silicon) | Input recording and replay, screen video, and live text, image and color triggers |
| Windows 11 x64 | Input recording and replay, screen video, and optional OCR for saved recordings |
| Linux x64 (X11) | Input recording and replay only. Available as an AppImage or .deb package |

Macroni is a proprietary desktop beta. Linux requires an X11 session.
On Mac, setup requires Accessibility and Screen Recording permissions even
when video is off. Recording and replay run locally. The app checks for updates
at startup. [How recording, OCR and sharing use your data](https://www.macroni.app/privacy).

### Can I reuse the same recording on a different operating system?

Record the task on each computer. In v0.1.18 the toolbar saves recordings
locally and has no command to import a recording file. Studio’s **Import link**
previews shared macro rules and actions. Running those rules requires macOS.

[Compare the five copy and paste tests](checks/v0.1.18/README.md#copy-and-paste-a-changing-value).
Each desktop replayed its own shortcuts to copy a new order number.

## Try a recording

![Macroni toolbar above the Studio timeline showing click and key markers on Linux X11](https://www.macroni.app/demos/linux-x11-studio-018.png)

This is the signed v0.1.18 AppImage on Ubuntu X11. The yellow marks
show clicks and the blue marks show keys. The toolbar controls desktop
playback. Studio’s loop control applies to the video preview.

| v0.1.18 action | Mac | Windows and Linux X11 |
| --- | --- | --- |
| Start or stop recording | Command + Shift + R | Ctrl + Shift + R |
| Start or stop replay | Command + R | Ctrl + R |

If another app handles a shortcut, use the toolbar. A click on Stop can
be recorded, so leave the toolbar in place. Playback repeats until you stop
it. [See what the practice window received on each pass](https://www.macroni.app/guides/record-and-replay#how-do-i-stop-playback).

Open the [typing exercise](https://www.macroni.app/guides/record-and-replay#test-a-recording)
or [save the standalone HTML file](https://www.macroni.app/demos/macroni-replay-check.html)
and open it in a browser. Use a scratch window and keep it in place.

1. Start recording. Click the empty field, type `test` and click **Check text**.
2. Wait three seconds and use the recording shortcut to stop. The field should be empty again.
3. Play the recording. Stop as soon as the counter reaches two or if a click misses.

Check that both recording and playback are off before switching windows.
Repeated clicks use the recorded positions. A moved window can put an
unrelated button under the pointer.

In our [v0.1.18 replay tests](checks/v0.1.18/README.md), the Windows app
repeated the two clicks and the word `test` in Microsoft Edge with the
browser context offline. The guide includes results for both Mac builds
and both Linux packages, plus three Linux auto clicker restart tests.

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
