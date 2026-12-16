REESTR TZ — PWA v0.3 (LIVE UPDATE TEST)

DEPLOY TO THE EXISTING GITHUB PAGES REPOSITORY
1. First make a GitHub backup: download the current repository ZIP or create a commit before replacing files.
2. Copy ONLY the files in this folder to the repository's published root:
   index.html, app.js, style.css, manifest.webmanifest, icon.svg, sw.js.
3. Commit the changes and wait for GitHub Pages to finish deployment.
4. Open the same PWA URL. Do not uninstall the PWA and do not clear Safari/Chrome website data.
5. The new service-worker cache is inventory-tz-v4. IndexedDB name is unchanged and DB schema upgrades from v2 to v3 without clearing existing records.
6. In PWA -> Резерв, export a local backup before changing any data.
7. Load TZ_Base_r0001.json using "Обновление общей базы и списка сотрудников". This file is distributed separately in the private-data folder of the full archive. Do not upload it to GitHub.
8. Select your own full name. The profile is stored on this device.

WHAT TO TEST
- Existing local records and edits are still visible after the app update.
- New common base shows revision TZ-REV-0001 and 643 source records.
- Employee selector shows the 16 active profiles from the shared base.
- The profile remains selected after closing/reopening the PWA.
- Offline opening works after the first successful load.
- Shared-base update does not discard local edits; a conflict is shown if both sides changed the same card.

NOT READY YET
- Do not send employee exchange JSON to the administrator yet.
- Do not use the local backup JSON as an administrator import package.
- The PWA full export and the admin merge/import format are still being aligned.
- The administrator's import page is not yet the production receiver for PWA files.

DATA SAFETY
- Never upload JSON files with equipment/serial data to GitHub Pages.
- Do not clear browser storage, uninstall the PWA, or delete IndexedDB during this test.
- Each employee should export a local backup to Files before the update.
