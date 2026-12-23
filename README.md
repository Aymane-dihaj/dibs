<img src=".claude-plugin/icon.png" width="88" alt="An orange clothes hanger">

# fitting-room

**Try designs on your own site before you pick one.** A skill for Claude Code.

You wouldn't buy a jacket from a description of it. So don't choose a design from a mock-up in a chat window. Say "I don't like this page, give me options", and Claude builds 3 or 4 working versions inside your project, with a switcher to flip between them. Pick one right there, add a note if you like, and the rest disappears.

[![A 25-second demo: four hero backgrounds, then four contact pages, tried on the page with a switcher. One is picked with the note "Make it orange" and the rest disappear.](assets/demo.webp)](https://cdn.jsdelivr.net/gh/Aymane-dihaj/fitting-room@main/assets/demo.mp4)

**[▶ Watch it with sound](https://cdn.jsdelivr.net/gh/Aymane-dihaj/fitting-room@main/assets/demo.mp4)** (25 seconds)

## Install

Inside Claude Code:

```
/plugin marketplace add Aymane-dihaj/fitting-room
/plugin install fitting-room@fitting-room
```

<details>
<summary>Or copy it by hand</summary>

```sh
git clone https://github.com/Aymane-dihaj/fitting-room
cp -r fitting-room/skills/fitting-room ~/.claude/skills/
```

</details>

## Use it

Start your dev server and ask in your own words:

- "Give me options for the contact page"
- "Show me different navbar styles so I can choose"
- "This hero isn't creative, try a few versions"

Flip through the versions on your page. When you like one, press **Use this**, write what you'd change if anything, and send it. Claude picks it up from there, so you never leave the browser.

Prefer the chat? Answer like you would in a shop:

| You say | Claude does |
|---|---|
| `2` | Keeps the second one and deletes the others, along with the switcher |
| `1 + 2` | Combines them |
| `2, but calmer` | Keeps it and adjusts it |
| `none` | Comes back with new ideas, not the same ones restyled |

## What to expect

- **Different ideas**, not one idea in four colours.
- **Your site**, with your fonts, components and content. The switcher takes your colours and font too, in light and dark mode.
- **Working versions.** Buttons click, fields type, and Claude tries each one at desktop and phone width first.
- **An opinion.** Claude says which one it would ship and why.
- **No leftovers.** It cleans up after you choose, and commits only when you ask.

The included [switcher](skills/fitting-room/Switcher.jsx) is one React file with no other dependencies. It remembers your choice when the page reloads and never shows in production. Not using React? The skill tells Claude to write the same thing for your framework.

Your pick goes to a [small script](skills/fitting-room/wait-for-pick.mjs) that runs only while Claude is waiting. It listens on your own computer, accepts picks only from pages served there, and stops after one.

## License

MIT. Made by [Nozel](https://nozel.me).

Music in the video: Sascha Ende, [ende.app](https://ende.app), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
