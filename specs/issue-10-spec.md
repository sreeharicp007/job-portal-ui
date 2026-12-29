# Technical Specification --- Issue #10

> **Status: already implemented.** The issue is CLOSED. PR #11 (commit `7bb9d57`) was merged to `main` on 2026-12-22.
> No further code is required to satisfy the issue. What remains is a browser check and one optional accessibility follow-up.

## 1. Issue Overview

| Field       | Value |
| ----------- | ----- |
| Title       | Inside the footer, when user hovers on "Contact Us" no text being displayed |
| Description | Hovering the footer "Contact Us" link should show help text explaining that it leads to a page for messaging the admin about a problem. |
| Labels      | None |
| Milestone   | None |
| Priority    | Low (assessed; not set on GitHub): cosmetic, navigation was unaffected |

## 2. Problem Analysis

**Original cause:** in `src/components/Footer.jsx`, Privacy Policy, Terms of Service and Cookie Policy were wrapped in the shared `Tooltip` component. "Contact Us" was a plain `Link` with only a hover highlight, so it had no help text to show.

**Current state on `main`:** "Contact Us" is wrapped in `Tooltip` with a `CONTACT_US_TEXT` constant (`Footer.jsx:13` and `Footer.jsx:173`). The link still targets `/contact`, which is registered in `src/App.jsx`.

**Remaining defect (from the fix, not reported in the issue):** `Tooltip` puts `tabIndex={0}` and `aria-describedby` on its wrapper span (`Tooltip.jsx:23-24`). The other footer items are plain text and need that. "Contact Us" contains a focusable link, so:

- keyboard users get two tab stops for one item;
- the description is attached to the wrapper, not to the link itself.

## 3. Proposed Solution

**For the issue:** none; the merged change is the minimal solution and follows the existing pattern.

**Optional follow-up:** let `Tooltip` accept a trigger that is already focusable.

- Add an optional `describedById` prop. When supplied, use it as the tooltip panel's `id` and omit `tabIndex` and `aria-describedby` from the wrapper.
- In `Footer`, pass that id and set the same value as `aria-describedby` on the "Contact Us" `Link`.

The tooltip still opens on keyboard focus because the outer span uses `group-focus-within/tooltip`. Removing only `tabIndex` would be simpler, but would leave the link without its description. The three text-only tooltips are unchanged.

## 4. Step-by-Step Implementation

Done in PR #11:

1. Add help copy --- `CONTACT_US_TEXT` constant in `Footer.jsx`.
2. Wrap the link --- `Tooltip` around the existing `Link`, keeping the highlight.

Optional follow-up, on a new branch such as `fix/footer-contact-tooltip-focus`:

1. Extend `Tooltip` --- add `describedById` as described above; default behaviour stays the same.
2. Update `Footer` --- generate an id with `useId`, then pass it to both the `Tooltip` and the `Link`.
3. Verify --- run lint and the manual checks below.

## 5. Verification Strategy

ESLint passes on `Footer.jsx` and `Tooltip.jsx`. The behaviour has not been checked in a browser as part of this analysis, and the PR discussion records no browser check either.

### Unit Tests

The project has no test runner, and adding one for this change is not justified. If one is introduced later:

- render `Footer` → "Contact Us" has a tooltip containing `CONTACT_US_TEXT`
- render `Tooltip` without `describedById` → wrapper is focusable (follow-up only)
- render `Tooltip` with `describedById` → wrapper is not focusable (follow-up only)

### Integration Tests

- click "Contact Us" → the Contact page renders at `/contact`

### Manual Checks

- hover "Contact Us" → help text and highlight appear; moving away hides them
- click "Contact Us" → navigates to `/contact`
- narrow viewport, footer links wrapped → tooltip is not clipped (the footer uses `overflow-hidden`)
- hover the other three items → tooltips unchanged
- Tab through the footer → currently two stops on "Contact Us"; one after the follow-up

## 6. Files to Modify

| File Path | Nature of Change |
| --------- | ---------------- |
| None | Issue already resolved |
| `src/components/Tooltip.jsx` | Optional follow-up: `describedById` prop |
| `src/components/Footer.jsx` | Optional follow-up: connect the id to the link |

## 7. New Files to Create

| File Path | Purpose |
| --------- | ------- |
| None | --- |

## 8. Existing Utilities to Leverage

| Utility | Benefit |
| ------- | ------- |
| `src/components/Tooltip.jsx` | Provides hover and focus display, styling and alignment |
| React `useId` | Already used by `Tooltip` for its id |

## 9. Acceptance Criteria

- [x] "Contact Us" has help text wired to hover (confirmed in code)
- [x] Text explains that users can message the admin about a problem
- [x] Link still targets `/contact`
- [x] ESLint passes on the affected files
- [ ] Hover, highlight and narrow-viewport placement confirmed in a browser
- [ ] Automated tests: not applicable, no test runner in the project

## 10. Out of Scope

- Redesigning the footer or `Tooltip`
- Changes to the Contact page or message submission
- Introducing a test framework
- Showing the help text on touch devices, where a tap navigates directly
