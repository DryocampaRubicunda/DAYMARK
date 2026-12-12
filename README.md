# Daymark — Space-themed MN / EN Time Capsule Website (Mongolian Cyrillic typography)

A responsive, bilingual (Mongolian / English) front-end prototype for writing messages to your future self. The visual direction is inspired by the supplied reference: a dark space background, oversized centered typography, violet highlights, planets, stars, and layered cosmic waves.

## Run it

1. Download and unzip the project.
2. Open `index.html` in a modern browser.
3. No package installation or build step is needed.

For local development, you can also serve the folder with a static server such as VS Code Live Server.

## Typography and language

The interface uses **Inter** for body text and controls, and **Manrope** for headings. These families were selected from font options checked for Mongolian Cyrillic Ө ө and Ү ү support. Mongolian line-height and letter spacing are tuned separately so letters remain clear and headings do not look cramped. Google Fonts loads the web fonts; Segoe UI and Arial remain as system fallbacks.

## Included

- Mongolian and English interface with persistent MN / EN language selection (Mongolian is the default).
- Mongolian Cyrillic-ready Inter body text and Manrope headings, selected for Ө ө and Ү ү support.
- Dark space theme by default, plus a light-mode toggle that remembers the selected theme.
- Responsive layout and mobile navigation.
- Time-capsule composer with title, message, future unlock date, and mood.
- Browser-local capsule storage using `localStorage`.
- Capsule collection with All / Waiting / Ready filters, detail view, and delete action.
- Sign-in and registration dialogs with front-end validation and password visibility controls.
- Three on-page YouTube embeds: a five-year message to the future self, Mr. Beat's time-capsule video, and the short film “Letter to My Future Self.” Each video plays inside its card, with a YouTube link as a fallback.
- Accessibility settings for larger text (100–200%), high contrast, reduced motion, and optional sound cues.
- Keyboard skip link, visible focus styles, labels, semantic sections, dialog semantics, and screen-reader status feedback.
- Mongolian / English date formatting and translated capsule statuses, notices, and confirmation prompts.

## Important before launch

This is a **front-end demo**, not a production account or message-delivery service.

- Login and registration are UI demonstrations only. No password is stored or sent, and the demo does not authenticate users.
- Capsules are stored in the current browser only. They do not sync between devices or accounts.
- Unlocking is checked when the page is opened. This prototype does not send emails, push notifications, or scheduled reminders.
- YouTube embeds require an internet connection and may be restricted by the video owner or the viewer's network settings.
- Before deployment, connect a secure authentication provider and database/API. Enforce access control and unlock dates on the server, validate submitted data on the server, and use HTTPS. Do not store raw passwords in browser storage.
- Review the completed production site with keyboard-only navigation, screen readers, zoom/text resizing, color-vision simulations, and automated/manual accessibility testing. The prototype uses WCAG 2.2 AA-oriented patterns, but code alone cannot certify conformance.

## Main files

- `index.html` — page structure, language/theme controls, video embeds, and dialogs
- `styles.css` — space visual design, light/dark themes, responsive layout, and accessibility states
- `script.js` — bilingual interface, theme persistence, capsule demo logic, local storage, dialogs, and settings
