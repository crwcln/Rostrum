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
| `ADVISOR_PAGE_ENABLED` | no | Build-time feature flag for the `#advisor` page. Defaults to enabled; set `false` to disable. This does not authenticate or restrict access to the page. |

The function is auto-registered from `edge-functions/` (route: `/api/officer-auth`):

- `GET /api/officer-auth` → `{ "enabled": true }` when `OFFICER_PASSWORD` is set.
- `POST /api/officer-auth` with `{ "password": "..." }` → `{ "ok": true }` when it matches.

When the function/app isn't available (e.g. opening `index.html` directly), the app falls back to the local "create a password on first unlock" flow.

## Cross-device sync (Firebase / Firestore)

By default state lives in this browser (plus the live PeerJS phone remote). To share live session setup across devices on the same site, connect a Firestore database:

1. Create a Firebase project, add a **Web app**, and create a **Firestore** database.
2. Add the env vars below in EdgeOne (they are injected into `dist/config.js` at build time), or paste the config into `config.js` for local use:
   - `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID`
   - `ROSTRUM_ROOM` — optional room name shared by the devices that should sync. If omitted, Rostrum derives a stable room from the site's origin and path, isolating unrelated deployments while keeping devices on the same site together.
3. Set Firestore security rules. Quick start (open — anyone with the app can read/write):

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /rostrum/{room} { allow read, write: if true; }
     }
   }
   ```

How it behaves: the unlocked host/console writes session setup and theme to `rostrum/<ROOM>` on change; every other device in that room subscribes with `onSnapshot` and updates live (a **Live** badge appears in the header). Theme edits, imported JSON, and other site properties sync in real time to devices in the same room. Older room records without a theme are migrated from the locally saved theme on the first connected device. State persists in Firestore, so a device that opens later still sees the same setup even if the host page is closed. Rostrum's Firebase web config and default room name are public, not access controls; configure restrictive Firestore rules (e.g. Firebase Auth) if you need to limit access. Note: Firestore documents are capped at 1 MiB, so prefer slide image URLs over many large embedded images.

Older deployments used the shared room `main`. To keep using its existing data, explicitly set `ROSTRUM_ROOM=main` on every device. Otherwise, the new site-specific default starts a separate room.

After an import, the toast reports whether it synced. If it says “this device only” or “live sync failed”, the deployed `dist/config.js` is missing the Firebase config (redeploy after setting `FIREBASE_*`/`ROSTRUM_ROOM`, or paste it into `config.js`) or the Firestore rules are blocking writes.

## Setup editor and slide imports

On the Officers page, **Edit setup** opens a section-based editor for the theme, session details, prompts, members, officers, and slides. Apply saves through the same live-sync path as JSON import. **Paste JSON** and **Export JSON** remain available.

Slides can be imported from a `.pptx` PowerPoint file or a JSON array / setup JSON file containing `slides`. Slide JSON may include a `layout` with a `ratio` and `elements` in normalized percentage coordinates (`x`, `y`, `w`, `h`). Imported PowerPoint text and shape geometry, direct/theme colors, solid slide backgrounds, images, and image crops are retained. Text and backgrounds are adjusted only when needed to preserve readable contrast. Grouped shapes and tables are handled. Unsupported elements (such as charts) and rotated groups are reported during import. Embedded image data counts toward Firestore’s 1 MiB document limit; use image URLs for larger decks.

## First-time member screen

On the main app (not the `#members` / `#board` / phone-remote views), members are asked for their name once. The name is saved on the device and added to the roster.

- If the entered name matches a registered officer’s full name or first name (case-insensitive), they are taken straight to the officer password screen (and land on the Officers page after unlocking).
- Otherwise they land in the member room.
- Use **Who am I?** in the header to switch names.

## Import / export setup (JSON)

The **Officers → Import / export setup** card can load a JSON file or **Paste JSON** containing theme, fonts, content, roster, and slides, or export the current setup. The **Paste JSON** editor is editable: its contents are kept between edits (and across reloads), and **Load current setup** fills it with the current config. Theme colors are merged, so variables you omit keep their current values instead of reverting to the defaults. Imported JSON and Site theme changes sync in real time to devices in the configured room. The **AI prompt** button opens a ready-to-copy prompt that describes the JSON schema, so an AI assistant can generate a config for you. The **Site theme** card lets you tweak background, surfaces, border, text, muted, accent, and hero colors live, set a font family / Google Fonts URL, and pick a **holiday theme** (string lights, holiday tree, hanging ornaments, or cozy restaurant lights). Example:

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
