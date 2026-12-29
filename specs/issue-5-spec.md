# Technical Specification --- Issue #5

> **Status: already implemented.** The issue is CLOSED. PR #7 (commit `9567652`) was merged to `main` on 2026-12-22.
> No further code is required. The hover checks in the PR's test plan were left unticked.

## 1. Issue Overview

| Field       | Value |
| ----------- | ----- |
| Title       | Inside the footer, when hover onto the "Terms of service" nothing being displayed |
| Description | Hovering "Terms of Service" in the footer should display explanatory text. |
| Labels      | None |
| Milestone   | None |
| Priority    | Low (assessed; not set on GitHub): cosmetic |

There are no comments on the issue.

**Wording discrepancy:** the body says the hover should show text "regarding cookie policy", while the title is about Terms of Service. The same sentence appears in issue #2 (Cookie Policy), so it is probably a copy-paste slip. The merged fix shows terms text, which matches the title. The issue author has not confirmed this in writing.

## 2. Problem Analysis

**Original cause:** in `src/components/Footer.jsx`, "Terms of Service" was an `<a>` with no `href` containing only a label and an empty gradient overlay. There was no text to display on hover.

**Current state on `main`:** the label is wrapped in the shared `Tooltip` component with a `TERMS_OF_SERVICE_TEXT` constant (`Footer.jsx:10` and `Footer.jsx:165`). The text covers accurate information, genuine listings and applications, and respectful conduct.

## 3. Proposed Solution

None beyond the merged change. It reuses the `Tooltip` introduced for Cookie Policy (PR #3), needs no new state, and also works on keyboard focus.

Trade-off: the text is a one-sentence summary, not a full terms document. The issue asks only for hover text.

## 4. Step-by-Step Implementation

Done in PR #7:

1. Add copy --- `TERMS_OF_SERVICE_TEXT` constant in `Footer.jsx`.
2. Replace the `<a>` --- wrap the label and highlight in `Tooltip`.

Remaining: run the manual checks below.

## 5. Verification Strategy

ESLint passes on `Footer.jsx` and `Tooltip.jsx`. The behaviour was not checked in a browser as part of this analysis.

### Unit Tests

The project has no test runner, and adding one for this change is not justified. If one is introduced later:

- render `Footer` → "Terms of Service" has a tooltip containing `TERMS_OF_SERVICE_TEXT`

### Integration Tests

- None needed; the item has no navigation or data flow

### Manual Checks

- hover "Terms of Service" → title, text and highlight appear; moving away hides them
- Tab to "Terms of Service" → tooltip appears on focus
- narrow viewport, footer links wrapped → tooltip is not clipped (the footer uses `overflow-hidden`; Privacy Policy needed `align="start"` for this reason in PR #6)
- hover the other footer items → their tooltips still work

## 6. Files to Modify

| File Path | Nature of Change |
| --------- | ---------------- |
| None | Issue already resolved |

If the narrow-viewport check shows clipping, adjust the `align` prop in `src/components/Footer.jsx`.

## 7. New Files to Create

| File Path | Purpose |
| --------- | ------- |
| None | --- |

## 8. Existing Utilities to Leverage

| Utility | Benefit |
| ------- | ------- |
| `src/components/Tooltip.jsx` | Provides hover and focus display, styling and alignment |

## 9. Acceptance Criteria

- [x] "Terms of Service" has text wired to hover and focus (confirmed in code)
- [x] Text describes the terms of service
- [x] ESLint passes on the affected files
- [ ] Hover and narrow-viewport placement confirmed in a browser
- [ ] Automated tests: not applicable, no test runner in the project

## 10. Out of Scope

- A full Terms of Service page or route
- Legal review of the wording
- Changes to the other footer tooltips
- Introducing a test framework
