---
title: Troubleshooting
description: What to check when reminders don't come, breaks don't count, or Breaklet seems to get it wrong.
---

## I'm not getting reminders

Check these in order:

1. **Are notifications allowed?** If not, the panel shows **Notifications are off** with a **Turn on** button. You can also check System Settings › Notifications › Breaklet. Reminders still show in the panel and the menu-bar figure still turns orange, but nothing pops up.
2. **Is a Focus on?** Do Not Disturb and other Focus modes hide notifications. To let Breaklet through, add it to the Focus's allowed apps in System Settings › Focus.
3. **Are reminders paused?** The menu-bar figure is dimmed while paused. The panel says why and until when.
4. **Are you outside your working hours?** If [working hours](/breaklet/docs/pausing/#working-hours) are on, Breaklet pauses outside them.
5. **Does Breaklet think you're on a call?** If the panel says **On a call**, some app is using your microphone or camera, perhaps one left open in the background. The orange or green dot in the menu bar shows which. Quit that app, or turn off **Hold reminders during calls and meetings** in [Settings › Pausing](/breaklet/docs/settings/#pausing).

## I see a reminder but no buttons

macOS shows a banner's buttons when you hover over it, under **Options**. To keep them on screen until you click one, set Breaklet's notifications to **Alerts** in System Settings › Notifications › Breaklet. Every choice is also in the panel.

## It says I was away, but I was reading

Breaklet only sees the keyboard and mouse. Reading or thinking without touching anything counts as away after 2 minutes, and as a break after 5 (to start with). If that happens a lot, raise **Count me as away after no input for** in [Settings › Reminders › Advanced](/breaklet/docs/settings/#reminders).

## It says I was away while I watched a video

Turn on **Don't count me as away while a video plays** in [Settings › Reminders › Advanced](/breaklet/docs/settings/#reminders). It works with web browsers and video players. A few players don't tell macOS they're playing, so they can't be seen.

Apps that only keep your Mac awake (like Amphetamine or `caffeinate`), screen sharing, and music don't count as a video.

## My break didn't count

- **A break needs your break length away** (5 minutes to start with), or half the length of an activity you chose. You can change the break length in [Settings › Breaks](/breaklet/docs/settings/#breaks).
- **Away starts after a short time without input** (2 minutes to start with), but it's counted from your last input, so you don't lose that time.
- **Did you come back early?** Breaklet asks **Back already?**. Choose **Count it** if that was enough.

Lock your Mac (⌃⌘Q) when you leave, and Breaklet knows straight away.

## I can't find Breaklet in the menu bar

On a Mac with a notch, menu-bar icons that don't fit are hidden behind it. Quit a menu-bar app you don't need, or hold ⌘ and drag icons to rearrange them, putting Breaklet further right.

## Launch at login won't stay on

If Breaklet asks you to, allow it in System Settings › General › Login Items.

## Something else

Open [Settings › About](/breaklet/docs/settings/#about) and choose **Send feedback by email** (or email [hello@greaterthanx.ca](mailto:hello@greaterthanx.ca?subject=Breaklet%20feedback)), or choose **Report a problem** to open a public form on GitHub. Both fill in your Breaklet and macOS versions for you.
