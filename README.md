# Rostrum

A single-file, live control room for a debate club: speaker queue, turn timer, stance board, tangent alerts, slideshow, announcements, and a member screen.

Open `index.html` locally, or deploy it to EdgeOne Pages.

## Deploy on EdgeOne Pages

The build step generates `dist/config.js` from environment variables.

1. Push this repo to EdgeOne Pages (Git integration).
2. Build settings (also set in `edgeone.json`):
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add environment variables under **Project Settings → Environment Variables**:

| Variable | Required | Description |
| --- | --- | --- |
| `OFFICER_PASSWORD` | yes | Officer login password. Hashed at build time; the plaintext is never shipped to browsers. |
| `OFFICER_PASSWORD_HASH` | optional | Precomputed `SHA-256("rostrum:" + password)` hex. Takes priority over `OFFICER_PASSWORD`. |

When neither is set, the app falls back to the local "create a password on first unlock" flow.

For local development, copy `.env.example` to `.env`, set the value, then run `npm run build` and open `dist/index.html` (or just open `index.html` to use the local create-password flow).

## First-time member screen

On the main app (not the `#members` / `#board` / phone-remote views), members are asked for their name once. The name is saved on the device and added to the roster.

- If the name matches a registered officer, they are taken straight to the officer password screen (and land on the Officers page after unlocking).
- Otherwise they land in the member room.
- Use **Who am I?** in the header to switch names.

## Import / export setup (JSON)

The **Officers → Import / export setup** card can load a JSON file containing theme, fonts, content, roster, and slides, or export the current setup. Example:

```json
{
  "theme": {
    "colors": {
      "--bg": "#0f0f10",
      "--s": "#1b1b1e",
      "--ac": "#ff8a3d",
      "--tx": "#f5f5f7"
    },
    "font": {
      "family": "Playfair Display",
      "url": "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;800&display=swap"
    }
  },
  "content": {
    "club": "Lincoln Debate Society",
    "title": "This House would abolish homework",
    "motion": "THW abolish homework for all students.",
    "scope": "Stay focused on today's motion.",
    "secs": 90,
    "announcement": "Pizza after the debate!"
  },
  "prompts": [
    ["Rule", "Stay neutral: facilitate clash without declaring a winner."],
    ["Question", "What is the strongest evidence for your position?"]
  ],
  "roster": {
    "members": [
      { "name": "Ada Lovelace", "stance": "Pro", "turns": 2 },
      { "name": "Alan Turing", "stance": "Con", "turns": 1 }
    ],
    "officers": [
      { "name": "Grace Hopper", "role": "President" },
      { "name": "Katherine Johnson", "role": "Moderator" }
    ]
  },
  "slides": [
    { "title": "Welcome", "body": "Tonight's motion", "img": "" }
  ]
}
```

Any section may be omitted. Colors accept CSS variable names with or without the leading `--`.
