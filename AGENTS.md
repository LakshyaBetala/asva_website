# AGENTS.md: ASVA website

Static site (HTML/CSS/JS, no build step), deployed by Vercel: a push to `main` goes live at the production site,
any other branch gets a preview only. Backend and product docs live in `LakshyaBetala/whatsapp_automation`
(branch `order-desk`: PROJECT_STATUS.md, ENGINEERING_PLAN.md, AGENTS.md).

## State on 22 Dec 2026
- `main` on GitHub = the live site.
- `handover/2026-12-22` = 5 unpublished commits: new prices (Lite 4,999 by e-mail; Collect and Recover with a
  founder price for the first 50 shops, then 7,999 and 12,999). Publish only after mail (Amazon SES) is set up
  on the ASVA server AND the owner says yes.
- `backup-prices`, `publish-now`, `whatsapp-questionnaire`: earlier drafts, kept for reference.

## Rules
- Never push to `main` without the owner's explicit yes (it publishes).
- Copy: plain English, no em or en dashes, no emoji, no uppercase eyebrows. Prices must match the server's plans.
- Check a page locally by opening it in a browser; keep `sitemap.xml` in step when adding pages.
