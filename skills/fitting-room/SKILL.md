---
name: fitting-room
description: Use when the user wants to choose between UI or UX designs, or asks for a creative rework with no fixed direction. Triggers include "give me options", "with options as usual", "show me different styles", "I want to choose", "like we did before", "I don't like this section, make it creative", "try a few versions", "let me try them on", of a page, section, hero, navbar, card, border, background, animation or interaction. Not for small fixes or a design the user has already specified.
---

# Fitting room

Build every option for real, inside the running project, with a small switcher on the page. The user flips between them in their own browser, picks one there, and everything else is deleted.

People judge a design by using it at full size, with their own content, fonts and scrolling. Pictures, chat mock-ups and descriptions hide what they need to feel. So the options go **in the site, on the page they will live on**, from the first round.

## Steps

1. **Look first.** Open the current page and read its code, colours, fonts and shared components. Name what is weak about it. Check whether a dev server is already running (`ss -ltnp`) and use that one.
2. **Pick 3 or 4 ideas that differ in concept**, not in colour or spacing. Each should answer "what is this page for?" in another way: one useful, one bold and simple, one playful. If two would get the same one-line description, replace one.
3. **Build each as its own component**, working for real: real content, real links, real data. Mark anything you had to assume.
4. **Add the switcher** (`Switcher.jsx` in this folder, or the same thing in the project's framework). Wrap only the part being decided: the page, one section, or one style. It reads the background, text colour and font from the page. Pass `accent` (the site's main colour) and `radius` (its button corners) so it looks like part of the site.
5. **Try every option yourself** in a browser at desktop and phone width: console errors, sideways scrolling, keyboard, reduced motion, and that the switcher covers nothing. Use the thing: type in the field, click the button.
6. **Start listening.** Run `node <this folder>/wait-for-pick.mjs` in the background with the longest timeout you are allowed (2 hours in Claude Code: `timeout: 7200000`). It exits when the user presses "Send to Claude", which wakes you. If the port is taken, use `--port` and pass the same `port` to the switcher. If you cannot run things in the background, skip this: the switcher then gives the user text to paste in the chat.
7. **Report and stop.** Do not commit. End your turn; do not poll.

## The report

- First line: the link to open, and where the switcher is.
- A numbered list, one line per option, in the switcher's order and with its names. Mark your pick and say why in one sentence.
- Anything you assumed that they must confirm.
- Last line: press **Use this** on the page and add a note if they want, or reply here with a number or a mix like "1 + 2".

## When they answer

The listener prints one line: `PICK {"decision":"toolkit","choice":3,"name":"Pile","note":"make the box taller"}`. `choice` is `null` when they pressed "None of these". The note is their feedback on the design: treat "3" with a note the same as "3, but..." in the chat. A note can also ask for a mix. If they answer in the chat first, stop the listener. While they are still choosing, start it again after it exits.

| They say | Do |
|---|---|
| A number | Keep that one. Delete the other options, the switcher and code only they used. Search for leftovers, build, look at the page again. |
| A mix ("1 + 2") | Build the mix, then clean up the same way. |
| "2, but..." | Clean up, then make the change to 2. |
| "None" or "not creative" | Say what the rejected set had in common, then build new concepts. Do not restyle the old ones. |
| A complaint about one option | Fix it and keep the switcher. They have not chosen yet. |

Cleaning up is part of the pick, so do it without being asked. Commit or push only when they say so.

## Common mistakes

- **Showing mock-ups in the chat first.** It costs a round, and the user then asks for them in the site.
- **One idea in four colours.** That is a settings panel, not a choice.
- **Saying you are listening when you are not.** Start the listener after your last test, and check it printed "Waiting".
- **Leaving it to them.** Always say which one you would ship.
- **A switcher that reaches visitors.** It is hidden in production builds, and it is deleted after the pick.
- **Losing their place.** The choice is kept in the URL (`?option=2`), so a refresh or hot reload stays on it.
