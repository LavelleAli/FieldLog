# FieldLog

[![CI](https://github.com/LavelleAli/FieldLog/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/LavelleAli/FieldLog/actions/workflows/ci.yml)

**Live site:** [field-log-ivory.vercel.app](https://field-log-ivory.vercel.app)

**Demo video:** [Walkthrough on YouTube](https://youtu.be/o3uY04PJ2RY)

[![FieldLog demo video: click to watch on YouTube](https://img.youtube.com/vi/o3uY04PJ2RY/hqdefault.jpg)](https://youtu.be/o3uY04PJ2RY)

FieldLog is an equipment-issue tracker for wind turbine maintenance crews. Technicians log issues with a priority, supervisors see what is open, in progress and resolved, and every status change and note is recorded so the next shift knows where things stand.

## Screenshots

| Desktop | Phone |
| --- | --- |
| ![Issue board on a desktop screen with four columns of issue cards](docs/screenshots/desktop.png) | ![Issue board on a phone with the dashboard stacked above a single column of cards](docs/screenshots/phone.png) |

| Create Card with a validation error | Dark mode |
| --- | --- |
| ![Create Card form on a phone showing the error "Error: Enter a turbine number, Example: WT-037" under the Title field](docs/screenshots/create-card-errors.png) | ![Issue board in dark mode on a desktop screen](docs/screenshots/desktop-dark.png) |

## Wireframe

![FieldLog dashboard wireframe](docs/dashboard-wireframe.svg)

The wireframe is also at [docs/dashboard-wireframe.svg](docs/dashboard-wireframe.svg).

## User stories

The three user stories are on the About page: `/about` in the app, or [app/about/page.tsx](app/about/page.tsx) in the code.

## Features

**Built so far**

- Issue board that shows each issue as a card: turbine ID, summary, priority, type, status, notes, ID and last-updated date
- Issues sorted by last-updated date, newest first
- Load More button that shows 4 more cards per click and hides once every card is shown
- Dashboard with a welcome message and live Open, In Progress and Resolved counts calculated from the issues
- Search across turbine ID, summary and notes
- Filter panel that narrows the board by status and priority, working together with search
- Empty states for "no issues yet" and "no matches", with a Clear Filters button
- Create Card form that adds a new issue to the board, with an error message for each required field
- Status dropdown on each card that saves the change and updates the card's last-updated date and the counts
- Edit button on each card that opens a form filled in with the issue's details; saving keeps the issue's ID and created date and updates its last-updated date
- Issues saved in the browser with localStorage, falling back to the seed issues if the saved data is missing or unusable
- Navbar with the FieldLog logo and links to the Account and About pages
- Light and dark colour scheme that follows the device setting
- 25 fictional seed issues

**Accessibility**

- Every form field has a label, including the search box
- Validation errors are linked to their fields with `aria-describedby` and announced by screen readers with `role="alert"`; each message starts with "Error:" so it doesn't rely on colour
- Visible focus on every control, and the whole app can be used with the keyboard alone
- Text contrast meets WCAG AA (4.5:1) in light and dark mode
- Page landmarks (`header`, `nav`, `main`, `footer`) and one `h1` per page
- Close and edit buttons are at least 24 × 24 px
- Lighthouse Accessibility score of 100, and an axe-core scan of every page and dialog, in light and dark mode at phone and desktop widths, with no violations

**Responsive layout**

- Mobile-first layout for phones, tablets, laptops and large screens, checked at 320, 375, 430, 768, 1024, 1440 and 2560 px with no sideways scrolling
- The card grid goes from four columns on desktop to one on phones; the dashboard, footer and dialogs stack on small screens

**Planned**

- Account page (sign-in and the technician's details)
- Log Book page
- A fuller About page
- Sorting options: created date, updated date, ID, title, type and status
- Filtering by date
- Animations and styling
- Backend

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [GSAP](https://gsap.com) animations
- [Font Awesome](https://fontawesome.com) icons
- [Vitest](https://vitest.dev) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for tests
- GitHub Actions for CI
- Deployed on [Vercel](https://vercel.com)

## Getting started

You need [Node.js](https://nodejs.org) 24, the version CI uses.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). If port 3000 is already in use, Next picks the next free port and prints it in the terminal.

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the production version |
| `npm run start` | Runs the production build |
| `npm run lint` | Checks the code with ESLint |
| `npx tsc --noEmit` | Type-checks the project once |
| `npx tsc --watch` | Type-checks the project every time a file is saved |
| `npm test` | Runs the tests and re-runs them when files change |
| `npx vitest run` | Runs the tests once |

## Testing

There are 12 tests, written with Vitest and React Testing Library. They find elements the way a user or screen reader would (by role, label and accessible name) rather than by class names.

| File | What it checks |
| --- | --- |
| [data/CardStorage.test.ts](data/CardStorage.test.ts) | Loading saved issues: nothing saved, valid saved cards, invalid JSON, and an invalid date |
| [components/issueboard/IssueBoard.test.tsx](components/issueboard/IssueBoard.test.tsx) | A saved card shows; changing a card's status updates the counts; search hides non-matching cards but keeps the counts; the page has a level-1 heading |
| [components/createcard/CreateCard.test.tsx](components/createcard/CreateCard.test.tsx) | Creating a card adds it to the board and the counts; submitting an empty form shows an announced error linked to the Title field |
| [components/editcard/EditCards.test.tsx](components/editcard/EditCards.test.tsx) | Editing a card replaces its title; saving with an empty title shows an announced error linked to the field |

jsdom, the simulated browser the tests run in, doesn't support `<dialog>.showModal()` yet, so [vitest.setup.ts](vitest.setup.ts) adds simple versions of `showModal` and `close`.

### Continuous integration

[.github/workflows/ci.yml](.github/workflows/ci.yml) runs on every pull request to `main`. It installs dependencies with `npm ci`, then runs lint, the type check, the tests and the production build. A pull request is merged only after all of them pass.

## Project structure

```
app/            Pages: / (issue board), /about, /account, /logbook
components/     IssueBoard (card list, search, filters and state),
                AssessmentCards (issue cards), Dashboard (counts, search,
                buttons), CreateCard and AddCardModal (new issue form),
                EditCards (edit form), FilterModal (filter panel),
                NavBar, Footer, FadeIn (GSAP fade-in)
data/           Fleetdata.ts: the Turbine type and the seed issues
                CardStorage.ts: loads and saves issues in localStorage
docs/           Wireframe and screenshots
public/         Logo and icon files
.github/        CI workflow
```

## Data model

Each issue follows the `Turbine` interface in [data/Fleetdata.ts](data/Fleetdata.ts):

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Unique ID from `crypto.randomUUID()` |
| `title` | `string` | Turbine ID, for example `WT-037` |
| `equipment` | `string` | Short summary of the issue |
| `priority` | `"low" \| "medium" \| "high"` | |
| `type` | `"mechanical" \| "hydraulic" \| "electrical"` | |
| `status` | `"open" \| "in progress" \| "resolved"` | |
| `notes` | `string` | Details of the problem or how it was fixed |
| `createdAt` | `string` | ISO date, set once when the issue is logged |
| `updatedAt` | `string` | ISO date, updated on every change |

## Limitations

- **Data lives in one browser only.** Issues are saved with localStorage, so they don't sync between devices or people, and clearing browser data resets the board to the seed issues.
- **No accounts yet.** The Account page and the "Welcome, Technician" greeting are placeholders, and there is no sign-in.
- **No date filter yet.** The Filter panel filters by status and priority only.
- **Issues can't be deleted.**
- **The layout shifts on first load.** The board loads in the browser only (`dynamic(..., { ssr: false })`) because it reads localStorage, so the footer jumps down when the cards appear. Lighthouse measures a Cumulative Layout Shift of about 0.27, which keeps the mobile Performance score at 85.

## Next steps

- A backend and database, so issues are shared across devices and crews, with sign-in for technicians and supervisors
- Reserve the board's space while it loads, using `dynamic`'s `loading` option, to remove the layout shift
- Add date filtering and the planned sorting options
- Build the Log Book page
- A full styling pass

## How I built this

I converted the project to TypeScript, designed the turbine data model, and built the Load More logic, the GSAP fade-in for new cards, the navbar, account page, colour scheme, footer, the Create Card form and its field validation, the Edit Card form, the live status counts, saving status changes from each card, the Filter panel layout, and the sorting and empty states.

I wrote the CI workflow, the storage and IssueBoard tests, and the accessibility fixes: labels, announced and linked errors, focus styles, contrast, heading order, landmarks, 24 px targets and the fixes from the axe scan. I tested the app with the keyboard only.

I used Claude, an AI coding assistant, for:

- The first layout scaffold that rendered issue cards from mock data
- A card layout fix (the title and equipment values were swapped)
- This README, the dashboard wireframe and the About page
- The Create Card modal's open, close and save logic, and the localStorage load and save code
- Guidance and a few lines of code for the Create Card field errors, the saved-card checks and the status dropdown
- Connecting search and filters to the board, and the edit button's label and size fix
- The Create Card and Edit Card tests, and the `<dialog>` stub for jsdom
- The responsive layout pass
- Running the axe scans and taking the screenshots (I made the fixes myself, with hints)

I reviewed and tested every AI-assisted change before merging it, and I can walk through any part of this code.
