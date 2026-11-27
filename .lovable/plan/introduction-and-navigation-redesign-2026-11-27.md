# Introduction and navigation redesign

## User-facing changes
- Replace the current introduction with a full-height editorial composition: supplied portrait at left, two-line Janhavi Patil name at right, exact internship statement, vertical social links, and a subtle circular identity badge.
- Keep the established dark colors and typography. On narrow screens, stack the name, statement, social links, and portrait without horizontal scrolling.
- Add the outlined down-arrow and filled resume link beside the existing navigation, with the supplied resume document opening in a new tab.
- Keep only About, Projects, Skills, Academic, and Contact in the navigation, as specified in the brief.

## Technical details
- Update only `Hero.tsx`, `Nav.tsx`, and the hero portrait mask styles; record the new task in `roadmap.md`.
- Reuse the existing portrait asset, resume URL, semantic color tokens, Button component, and motion library. Respect reduced-motion preferences.
- Verify the live preview at desktop and mobile widths, inspect build diagnostics, and commit the completed changes.
