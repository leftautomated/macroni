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

The clicker restarted in **one of three tests** of the signed AppImage on
Ubuntu 22.04 x64 with Xvfb. Each test started in a fresh profile. We
recorded and replayed a macro, then set the clicker to one left click per
second over a separate target. The first four clicks arrived in all three
tests. We pressed Stop, moved the pointer back to the target and saw no more
clicks for five seconds.

| Test | What happened when we pressed the same control again |
| --- | --- |
| [First](linux-appimage-attempt-1.json) | The toolbar still showed **Stop clicking**. No additional clicks arrived in seven seconds. |
| [Second](linux-appimage-attempt-2.json) | Two more clicks arrived. The count held at six for five seconds after the next stop. |
| [Third](linux-appimage-attempt-3.json) | **Stop clicking** and **Clicking now** remained visible. The log contained one completed Start and one completed Stop. There was no second Start and no additional click in seven seconds. |

[Watch the third test](linux-appimage-attempt-3.mp4). We planned six runs
in the same session and ended the test when the second run failed. At
about 33 seconds, the pointer returns to the control and the counter
stays at four.

Wait for **Start clicking** to return before attempting another run.
Use a [practice counter](https://www.macroni.app/auto-clicker#count-test-clicks)
first. If the toolbar and counter disagree, keep the pointer over a harmless
area and quit the app. These tests do not establish a failure rate on
physical desktops or explain what happens on other operating systems.

## Windows recorder and auto clicker

In [one Windows Server 2025 session](windows-clicker.json), the signed
x64 installer and installed executable passed Authenticode verification.
We recorded two clicks and the word `test`, cleared the field, replayed
the macro and stopped it. The practice form received the same values both
times. We then opened the auto clicker in the same toolbar and selected
one left click per second.

A separate counter received four clicks, then two after restarting the
clicker. Within each run, the gaps between presses were 984 to 1,000 ms.
The pointer returned to the target after each stop. The count held for
five seconds both times, and **Start clicking** was enabled after the
second stop. The timestamps start before looking up the first control,
so the first timestamp includes test setup time.

This was a simulated test with video capture off on Windows Server 2025
build 26100. We did not test Windows 11, other rates or other mouse buttons.
