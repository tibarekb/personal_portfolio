# Tibarek Berassu — Personal Portfolio

A static HTML/CSS/JavaScript portfolio for GitHub Pages. No build process or backend is required.

## Install / update

Copy `index.html`, `style.css`, `mediaqueries.css`, `script.js` and this README into the root of the existing `tibarekb/personal_portfolio` repository. Keep the existing `assets/` directory unchanged. The design uses `assets/profile-pic.jpg` and `assets/Tibarek Mesfin Berassu Data Engineer.pdf` from that repository. This update package does not include the binary assets. Open `index.html` locally, then commit the files on a new branch and open a pull request. Review the content and current CV before merging to the GitHub Pages publishing branch. Verify the published page after deployment.

For local testing, run `python -m http.server 8000` from the repository root and visit http://localhost:8000. Check the mobile layout, category filters, contact links, profile photograph and CV download. If JavaScript is unavailable, all projects remain visible.

## Components and request flow

- `index.html`: semantic page sections, navigation, project cards, public links and CV download.
- `style.css`: typography, layout, visual components and accessible focus styles.
- `mediaqueries.css`: responsive layouts for tablets and phones.
- `script.js`: client-side project filtering and a fallback for missing profile images.
- `assets/`: public image and PDF files.

A visitor's browser requests the HTML page from GitHub Pages over HTTPS. It then requests the linked CSS, JavaScript and image files. Project filters operate on the already-loaded DOM and do not make network requests. Clicking the CV link requests the public PDF. Contact links open the visitor's mail application or navigate to external websites.

## Authentication and credentials

This website does not implement visitor authentication or authorization. There is no login endpoint, server-side session, JWT, OAuth flow, password database, cookie-based authentication or token storage in the site code. Public GitHub Pages assets, including the CV, are accessible to visitors. The repository owner's GitHub credentials and permissions are separate from the public website. Never add personal access tokens, API keys, passwords or other secrets to HTML, JavaScript, CSS, or public assets. If a future feature requires authenticated API access, use a separate backend and keep secrets server-side.

## Content notes

The project descriptions are deliberately concise, without unverified performance metrics or unsupported claims of clinical deployment. The research cards describe explorations/prototypes. Direct links to project repositories are omitted where they could not be verified; the GitHub profile and existing portfolio repository remain linked. The diagrams are conceptual illustrations, not experimental results. Update the CV PDF if it is outdated.
