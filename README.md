# Rostrum

A single-file, live control room for a debate club: speaker queue, turn timer, stance board, tangent alerts, slideshow, announcements, and a member screen.

Open `index.html` locally, or deploy it to EdgeOne Pages.

## Deploy on EdgeOne Pages

The officer password is verified at runtime by an Edge Function, which reads the password from an EdgeOne environment variable. The plaintext is never in the client bundle.

1. Push this repo to EdgeOne Pages (Git integration).
2. Build settings (also set in `edgeone.json`):
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add the environment variable under **Project Settings → Environment Variables** (Production and Preview):

| Variable | Required | Description |
| --- | --- | --- |
| `OFFICER_PASSWORD` | yes | Officer login password. Read at runtime by `edge-functions/api/officer-auth.js` via `context.env`. |

The function is auto-registered from `edge-functions/` (route: `/api/officer-auth`):

- `GET /api/officer-auth` → `{ "enabled": true }` when `OFFICER_PASSWORD` is set.
- `POST /api/officer-auth` with `{ "password": "..." }` → `{ "ok": true }` when it matches.

When the function/app isn't available (e.g. opening `index.html` directly), the app falls back to the local "create a password on first unlock" flow.

## First-time member screen

On the main app (not the `#members` / `#board` / phone-remote views), members are asked for their name once. The name is saved on the device and added to the roster.

- If the name matches a registered officer, they are taken straight to the officer password screen (and land on the Officers page after unlocking).
- Otherwise they land in the member room.
- Use **Who am I?** in the header to switch names.

## Import / export setup (JSON)

The **Officers → Import / export setup** card can load a JSON file or **Paste JSON** containing theme, fonts, content, roster, and slides, or export the current setup. The **AI prompt** button opens a ready-to-copy prompt that describes the JSON schema, so an AI assistant can generate a config for you. The **Site theme** card lets you tweak background, surfaces, border, text, muted, accent, and hero colors live, plus a font family / Google Fonts URL. Theme changes apply across all views and sync to open member screens. Example:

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
