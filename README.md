# BJJ Memory Map

A mobile-first Brazilian Jiu-Jitsu training journal that turns spoken or typed class recaps into structured session notes, technique categories, tags, review items, and a visual technique mind map.

## Run

```bash
npm start
```

Open `http://127.0.0.1:4173`.

## Android App

This project has already been converted into an Android-ready Capacitor app.

### One-time setup

Install Android Studio from `https://developer.android.com/studio`.

During setup, keep the default Android SDK and emulator options checked.

### Update the Android app after web changes

```bash
npm run android:sync
```

### Build an installable debug APK

```bash
npm run android:build
```

The generated APK will be here:

`android/app/build/outputs/apk/debug/app-debug.apk`

### Open the Android project

```bash
npm run android:open
```

Android Studio will open the `android` folder. After it finishes syncing, press the green Run button to launch the app on an emulator or plugged-in Android phone.

### Build for sharing or Google Play

In Android Studio, use:

`Build` -> `Generate Signed App Bundle / APK`

Choose `Android App Bundle` for Google Play, or `APK` if you only want to install it directly on your own phone.

## Check

```bash
npm run check
```

The check command validates JavaScript syntax and runs a parser/render smoke test against a realistic BJJ recap.

## MVP Features

- Voice note capture through browser speech recognition when supported.
- Typed recap fallback for browsers without speech recognition.
- BJJ-aware extraction for common takedowns, guards, guard passes, control positions, escapes, sweeps, submissions, drills, sparring notes, and mistakes.
- Automatic session title, summary, categories, positions, tags, review notes, and mind-map nodes/edges.
- Editable title and summary before saving.
- Local session storage with history, search, category filters, technique library, progress insights, JSON export, and delete.
- Calendar view showing saved sessions by day, with selected-day details and filters by search, category, and position.
- Calendar day sessions include edit and delete actions.
- Mind-map nodes are clickable, so each position or technique can store its own focused note.
- Stitch UI export applied as a responsive command-center interface with desktop sidebar navigation, top search, premium green/clay styling, and mobile bottom navigation.

## Current Architecture

- `index.html` defines the mobile app shell and core screens.
- `styles.css` contains the responsive UI system.
- `app.js` contains the BJJ taxonomy, parser, mind-map renderer, local storage, and UI events.
- `server.mjs` serves the static app locally without external dependencies.
- `scripts/smoke-test.mjs` verifies the core parser and render path in Node.

## Next Useful Upgrades

- Replace heuristic parsing with an AI extraction API that returns the structured JSON schema.
- Add real audio upload/transcription for browsers that do not support Web Speech.
- Add editable technique rows, custom techniques, and merge/rename support in the library.
- Add cloud sync and account storage.
- Add review plans by belt level, competition prep, and coach feedback.
