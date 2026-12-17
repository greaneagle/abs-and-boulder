# ABS & BOULDER

An offline-first, mobile workout PWA for guided abdominal training, structured bouldering and unstructured free climbing. It has no accounts, analytics or remote database: personal records stay in the browser's IndexedDB until explicitly exported.

Climbing sessions include per-boulder start/stop timing, automatically inferred between-boulder time, expandable session history, JSON/CSV log export, and an optional Smart Training mode that adapts grade suggestions to recent results without restricting what the climber records.

## Run locally

Node 20+ is recommended.

```bash
npm run build
npm run dev
```

Open the printed local URL. `npm test` runs the critical logic checks. The production application is a buildless static PWA in `dist/`.

## GitHub Pages

Push this repository to `main`, then select **GitHub Actions** as the Pages source in repository settings. The included workflow uploads `dist/`. All asset and PWA paths are relative, so repository subpaths work without configuration and refreshes stay on the static entry page.

## Install on a phone

- Android Chrome: open the deployed URL, use the browser menu, then **Install app**.
- iOS Safari: open the URL, tap **Share**, then **Add to Home Screen**.

Open the app online once so its shell can be cached. Afterwards, workout tracking and history work offline.

## Data, backups and recovery

Confirmed sets, attempts, breaks and active workout state are written to IndexedDB immediately. Timers are derived from persisted timestamps, so locking the phone or refreshing does not reset elapsed time. Settings → **Export all data** downloads a readable JSON backup. **Import backup** validates and previews a file before replacing data.

Browser storage remains specific to the origin and browser profile. Clearing site data, browser eviction or device failure can erase it; export backups regularly and import them when moving devices or origins.

## Mobile browser limitations

Timestamp-based timer recovery is reliable after reopening, but a PWA cannot guarantee sound, vibration, wake lock or continuous JavaScript execution while the OS suspends it. The app deliberately does not claim background alarms. Service-worker updates never delete IndexedDB records.

## Mobility routines

The Mobility tab includes illustrated, guided 5- and 10-minute warm-ups plus 5- and 10-minute post-climb stretching routines. Each movement has an optimized illustration, a form cue, and an automatic countdown timer.


### Smart Training paths

- **Power Volume** (default): favors successful reps, keeps grade 3 as the main work zone, schedules grade-2 recovery reps, and requires four straight grade-3 sends before an optional grade-4 test.
- **Balanced Build**: advances after three sends at the same grade.
- **Limit Project**: allows short challenge blocks with explicit recovery.
