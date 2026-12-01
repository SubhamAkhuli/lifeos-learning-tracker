# LifeOS Learning Tracker

## What this tracker is

LifeOS Learning Tracker is a responsive, static website for following a structured learning path while tracking the features you later implement in the LifeOS app. The focus is learning deeply first and building with each concept after completing its lesson. It stores progress in the current browser and can optionally sync it to your private Google Sheet.

## Run it

1. Download and extract the project.
2. Open a terminal in the project folder and run `python -m http.server 8000`.
3. Visit `http://localhost:8000` in a modern browser.
4. Progress is saved in that browser's local storage. Use **Export backup** to save a portable JSON copy.

You can also open `index.html` directly, but a local web server is recommended for consistent browser behavior.

## Main project structure

- `index.html` — the four main views, dialogs, forms, and page structure.
- `styles.css` — visual design, desktop and mobile layouts, and responsive components.
- `app.js` — learning path, schedule and break behavior, local storage, cloud sync, and progress rendering.
- `google-apps-script/Code.gs` — the Google Apps Script endpoint for Google Sheets storage and scheduled Gmail reminders.
- `README.md` — setup, usage, deployment, and security guidance.

## Features

- **Overview:** learning progress, LifeOS Builder progress, next lesson, activity, and a browsable weekly calendar.
- **Learning path:** detailed Python foundations curriculum, study references, lesson status, reflections, and time tracking.
- **LifeOS Builder:** 20 Python lesson-linked Finance CLI milestones with small, checkable implementation steps. Completing a Python lesson automatically marks its learning milestone complete, adds 0.1% to Builder progress, and unlocks its coding checklist.
- Completing lessons early automatically rebuilds the remaining lesson dates from the next preferred study day. The Overview button changes to **Start next lesson** after completing a lesson that day.
- **Settings:** preferred study days, tentative Python target date, schedule extension, overdue lesson rebuild, planned breaks, cloud sync, and reminder settings.
- **Flexible schedule:** new lessons are planned for Monday, Wednesday, and Friday by default. Choose other study days and apply them to unfinished lessons. No daily quota is required.
- **Schedule changes:** extend unfinished lessons by a chosen number of days, or rebuild overdue lessons into future preferred study slots. Completed lessons are not moved by these schedule actions.
- **Break planner:** choose a start date and duration. Breaks appear on the calendar and shift affected unfinished lessons; removing a break does not pull lessons back.
- **Learn before building:** a lesson's linked LifeOS milestone becomes available only after marking the lesson complete.
- The Builder cannot detect files created on your computer. After you implement a step (for example, creating `main.py`), check it off in the Builder; each lesson's progress and coding steps are tracked separately.
- Responsive laptop and mobile layouts, JSON import/export, and optional browser notifications while the website is open.
- Optional Google Sheets cloud sync and scheduled Gmail learning reminders using your own Apps Script deployment.

## Publish on GitHub Pages

1. Create a GitHub repository. Consider keeping it private while testing.
2. Upload the project files, including `index.html`, `styles.css`, `app.js`, the `google-apps-script` folder, and this README.
3. In repository **Settings → Pages**, choose deployment from a branch.
4. Select `main` and `/ (root)`, then save.
5. Open the published Pages URL.

## Google Sheets sync and Gmail reminders

The static website does not contain Google credentials. You create and own the Apps Script backend and spreadsheet; its source is in [`google-apps-script/Code.gs`](./google-apps-script/Code.gs).

1. While signed in to your Google account, create a project at [script.google.com](https://script.google.com/).
2. Replace the starter code with the contents of `google-apps-script/Code.gs`, then save.
3. In the Apps Script editor, select and run `setupLifeOS`. Approve the requested Google Sheets and Gmail permissions. The run log prints the spreadsheet URL and a private sync token. Keep the spreadsheet private and do not share the token.
4. Select **Deploy → New deployment**, choose **Web app**, choose **Execute as me**, and choose **Anyone** for access. Deploy and copy the URL ending in `/exec`. The token is checked by the script; it is not embedded in this repository.
5. In the tracker, open **Settings → Cloud sync and reminders**. Confirm the web app URL and enter the token on the first device. Choose **Upload once & auto-sync** to keep that device's progress in Sheets, or **Download once & auto-sync** to load existing cloud progress.
6. Connect each additional browser or device once, using the same URL and token, then choose download to load the cloud data there. The connection details are kept in that browser's local storage. After connecting, changes sync automatically; you do not have to enter the token or press a save button for each change. Clearing browser data or switching browsers requires connecting that browser again.
7. To schedule email, enter the destination address and enable Gmail reminders in the same settings dialog. Set the desired timezone in Apps Script **Project Settings**. Reminder delivery is approximate because the script checks every 15 minutes. Updating reminder settings removes any existing `sendLearningReminder` triggers before creating a new 15-minute trigger, so repeated updates do not create duplicate triggers.

The tracker uses an explicit upload or download confirmation when connecting. Once connected, the most recently updated whole tracker state wins. Sync before switching devices and avoid editing offline on multiple devices at once. Export/Import backup remains available.

## Security and storage notes

- The deployment URL is prefilled in this copy. The private token is not included in the app source or exported JSON backups. After connecting, the URL and token are stored in that browser's local storage.
- The Apps Script endpoint must be reachable by the static website, so it is deployed for public access and protected with a private sync token. Anyone who obtains both the URL and token may be able to read or replace this tracker data and change reminder settings. Do not commit or share the token.
- Keep the spreadsheet's sharing permissions private. Google Sheets is lightweight storage for this personal tracker, not a password database or a multi-user authentication system.
- A future admin area and login can be added, but use an identity provider (for example, Firebase Authentication) and backend authorization for user accounts. The current Apps Script token is a personal sync mechanism, not user login or multi-user access control.
- Gmail reminders are sent by the Google account that owns the Apps Script project. Browser notifications require permission and the website to remain open.

## Updating the Apps Script deployment

After changing `Code.gs`, open **Deploy → Manage deployments → Edit**, select **New version**, and deploy it. Keep the existing web app URL and token. The current script stores planned breaks in cloud state, so redeploy after updating the script to make break sync available.
