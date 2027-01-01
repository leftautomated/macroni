# Macroni v0.1.18 replay tests

We tested the [published installers](https://github.com/leftautomated/macroni/releases/tag/v0.1.18)
on January 1, 2027. These are first-party checks with simulated input in
disposable desktops. We used a separate recording per machine, kept the
target in the same position and used synthetic values.
The reports include SHA-256 hashes for comparison with the release assets.

## A click outside the Studio trim still ran

In a separate Linux AppImage test on Ubuntu 22.04 X11, we recorded a click
in a field, the word `test` and a click on **Check text**. After restarting
Macroni, we dragged the end handle in Studio to keep the letters and exclude
the button. Studio saved the end at 1,844 ms. Ctrl+R still sent the click
at 2,193 ms. The practice window received the button click twice, once
during recording and once during replay.

Record again without the unwanted action. This test covered Ctrl+R in
the AppImage with screen video off. The toolbar Play button, Debian package,
Mac and Windows remain untested for this behavior.

[Watch the trim and replay](https://www.macroni.app/demos/trim-018-appimage.mp4)
or [inspect the event times and received clicks](https://www.macroni.app/demos/trim-018-appimage.json).

## Try it in a browser

Save the [practice page](https://www.macroni.app/demos/macroni-replay-check.html)
and open it in a scratch window. Keep the toolbar beside the form.

1. Start recording. Click the empty field, type `test` and click **Check text**.
   The counter should show 1 and the field should clear.
2. Wait three seconds before stopping the recording. This leaves time to stop playback.
3. Press Play once. Stop playback at 2 or immediately if a click misses.
   Confirm the counter stays at 2 and recording is off. Manual clicks also count.

[Microsoft Edge on Windows Server 2025](windows-edge.json) received both
clicks and the exact word again on playback. The count stayed at 2 for
eight seconds after stopping. The browser context was offline and loaded
only the local file. The host was online. We did not test Windows 11 in this run.

## Copy and paste a changing value

We recorded shortcuts while the source read `BOX-17`, then changed it to
`BOX-204`. Before each pass, the destination read `replace me` and the
clipboard held `unused`. Replay pasted **BOX-204** on all five builds.
The destination and clipboard still held that value eight seconds after Stop.

| Desktop and observations | What worked in the practice window |
| --- | --- |
| Mac [Apple silicon](https://www.macroni.app/demos/copy-018-mac-arm64.json) and [Intel](https://www.macroni.app/demos/copy-018-mac-x86_64.json) | Command+A, Command+C, then Command+A and Command+V in the destination. We had to enable the standard editing shortcuts in our form first. |
| [Windows Server 2025](https://www.macroni.app/demos/copy-018-windows.json) | The same sequence using Ctrl. We did not check Windows 11. |
| Ubuntu 22.04 X11 [AppImage](https://www.macroni.app/demos/copy-018-appimage.json) and [Debian package](https://www.macroni.app/demos/copy-018-deb.json) | Pasting initially inserted the number into the old text. We used Ctrl+A to select it, then Backspace before Ctrl+V. |

These were native practice forms with screen video off. We made separate
recordings on each desktop. File compatibility across systems is untested.
To [try a browser version](https://www.macroni.app/macro-recorder#try-copying-a-changing-value),
save your clipboard contents first and use only the sample values.

## Can the stop shortcut start another recording?

In v0.1.17 it could. Update before replaying older recordings. In these
v0.1.18 practice windows, the recorded stop shortcut no longer started
another recording. We let playback continue past the first repeat to
check what happened next. Playback can keep looping.

| Environment and report | Observed result |
| --- | --- |
| macOS on [Apple silicon](https://www.macroni.app/demos/loop-018-mac-arm64.json) and [Intel](https://www.macroni.app/demos/loop-018-mac-x86_64.json) | Both Homebrew installs repeated the sample. Each log shows one recording start. |
| [Windows Server 2025](https://www.macroni.app/demos/loop-018-windows.json) | Three passes with the field cleared each time gave `test` each time. A retained field ended with `testtesttest`. Both were unchanged for ten seconds after stopping. |
| Ubuntu 22.04 X11 with [AppImage](https://www.macroni.app/demos/loop-018-appimage.json) or [.deb](https://www.macroni.app/demos/loop-018-deb.json) | Both repeated the word. On the third pass a click placed the caret inside the existing text, yielding `ttestesttest`. Clear the field between passes. |
| [Older recording on Linux](https://www.macroni.app/demos/loop-018-upgrade.json) | A recording created in v0.1.17 played in v0.1.18. The saved recording was unchanged. |

Mac and Linux logs cover twelve seconds after the first repeated submission.
Linux ran under Xvfb. These trials leave Wayland, physical input and changing
window layouts untested.

## Which tasks worked with restricted network access?

- The [Debian package](linux-deb.json) recorded the clicks and word, restarted and replayed them in a Linux network namespace with loopback only. Linux records input without screen video.
- On [Apple silicon](https://www.macroni.app/demos/video-018-mac-arm64.json) and [Intel](https://www.macroni.app/demos/video-018-mac-x86_64.json), the app saved video while outbound IP connections were denied for its process.
- On Windows Server 2025 we checked video [with normal connectivity](https://www.macroni.app/demos/video-018-windows.json) and [with an outbound firewall rule for the app](https://www.macroni.app/demos/video-018-windows-restricted.json).

The Mac and Windows hosts remained online. We did not inspect traffic.
Macroni checks for updates at startup. See [privacy and data handling](https://www.macroni.app/privacy).

## Linux AppImage auto clicker

After replay we selected one left click per second on a separate target.
In the [first attempt](linux-appimage-attempt-1.json) the target received
four clicks and stayed at four for five seconds after Stop. The toolbar
still showed **Stop clicking**. A second press at the same location
produced no additional clicks in seven seconds. We expected two.

In a [fresh attempt with the same build](linux-appimage-attempt-2.json),
the target received four clicks, then two more. Each count held for five
seconds after Stop. We don't know why the first restart failed or how
often it happens. Check the toolbar and test with a harmless target before use.
