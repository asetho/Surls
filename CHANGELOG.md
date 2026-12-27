# Changelog

## 3.8.0 - 2026-12-27

### Added

* Let an opted-in Keycloak profile revoke its linked Surls session when another app starts Global Logout. Regular Surls sign-out still ends only the Surls session.
* Pass the optional `OIDC_BACKCHANNEL_LOGOUT_PROVIDER` setting through Docker Compose.

### Upgrade Notes

The Docker app applies an additive database migration at startup. Global Logout is off by default. To opt in, set `OIDC_BACKCHANNEL_LOGOUT_PROVIDER` to the Keycloak profile key and configure its backchannel callback. Existing Surls sessions become eligible after signing in again.

## 3.7.1 - 2026-12-24

### Changed

* Update Nodemailer to 10.6.8 and Lucide icons to 1.94.0.
* Refresh the Node.js and React type definitions, the Next.js ESLint configuration, and the GitHub Actions Node.js setup action.

### Security

* Update cross-spawn, minimatch, mysql2, and semver to address dependency security advisories.

### Upgrade Notes

No database migration or new environment variables are required when upgrading from 3.7.0.

## 3.7.0 - 2026-11-30

### Added

* Switch annotation mode on and off from the Surls app, website, and documentation in the ChatGPT browser.
* See the latest release, stars, and forks in the GitHub badge on the Surls website.

### Changed

* Keep the light or dark theme in sync between the Surls website and documentation.
* Expand the email delivery and macOS Share setup guides.

### Security

* Update Prisma's Effect dependency to 3.22.1 to resolve the high-severity Dependabot alert.

### Upgrade Notes

No database migration or new environment variables are required when upgrading from 3.6.0.

## 3.6.0 - 2026-11-12

### Changed

* Use five-character, case-sensitive codes with mixed-case letters and digits for newly generated short links, including file uploads.
* Mark uploaded file links with a paperclip and tooltip in link management.

### Upgrade Notes

Existing links keep their codes. No database migration or new environment variables are required. New automatic upload links are easier to guess; use a longer custom keyword when access to the file should be harder to discover.

## 3.5.1 - 2026-11-12

### Fixed

* Let browser uploads complete by sending the CSRF token in the request header only.
* Report unavailable upload storage as a server error instead of invalid multipart data.

### Upgrade Notes

No database migration or new environment variables are required. Upload directories must be writable by the app user.

## 3.5.0 - 2026-11-12

### Added

* Choose link creation, file uploads, or both when creating an API token.

### Changed

* Stream uploads to disk so a user's unlimited per-file setting no longer falls back to 25 MiB. Per-user and site storage quotas still apply.
* Let Surls Share 1.0.5 read the token owner's upload limit and stream larger files without loading them fully into memory.

### Upgrade Notes

No database migration or new environment variables are required. Existing API tokens keep their permissions. Install the separately signed Surls Share update for the Mac extension. Reverse proxies and hosting providers may impose their own request-size limits.

## 3.4.1 - 2026-11-12

### Security

* Keep copied upload links and their stored files consistent during concurrent link creation and deletion.
* Close page-title response streams when the read limit is reached.
* Bound file URL handling and preserve cancellation in the macOS Share extension.

### Upgrade Notes

No database migration or configuration changes are required. The Share extension update is released separately as Surls Share 1.0.4.

## 3.4.0 - 2026-11-11

### Added

* Customize the subject, plain-text message, and HTML message for all six system emails from Email settings.
* Send a preview of an unsaved template to a chosen mailbox using an inactive sample code or reset link.

### Changed

* Include an HTML version alongside the plain-text version of system emails.
* Require a recent successful check of the exact SMTP settings before saving. Editing a field locks Save until the settings are checked again.

### Upgrade Notes

No database migration or new environment variables are required. Existing email wording stays in place until a template is customized. SMTP connection checks do not send email; clearing and checking the configuration still allows email delivery to be disabled.

## 3.3.0 - 2026-11-11

### Added

* Check SMTP connection and login before saving settings, without sending a message.
* Set an optional From name and choose the recipient for SMTP test delivery.

### Changed

* Use an email address entered as the SMTP username when the sender address is left blank.
* Allow 10 test messages per site admin every 15 minutes and explain recipient rejections.

### Upgrade Notes

No database migration or new environment variables are required. Existing SMTP relay settings continue to work. Enter a receiving mailbox or alias when testing email delivery.

## 3.2.7 - 2026-11-11

### Security

* Use patched minimatch 11.0.1 in the TypeScript ESLint development toolchain.

### Changed

* Update Nodemailer to 10.3.1, the passkey server to 14.1.0, otplib to 13.6.0, and Argon2 to 0.45.2.
* Update Vitest coverage, Node.js types, and the container registry login action.

### Upgrade Notes

No database migration or configuration changes are required. Verify SMTP and the enabled sign-in methods after deployment.

## 3.2.6 - 2026-11-03

### Security

* Update Next.js to 16.4.5 and fast-uri to 3.1.9 to address reported dependency vulnerabilities.
* Reject short-link destination URLs that exceed the storage limit after URL normalization, including during CSV import preview.

### Changed

* Update Nodemailer to 10.2.1, Prisma packages to 7.10.1, eslint-config-next to 16.4.5, and the Python setup and container registry login actions.

### Upgrade Notes

No database migration or configuration changes are required. If SMTP is configured, send a test message from Settings → Email after upgrading.

## 3.2.5 - 2026-10-23

### Security

* Update Nodemailer to 10.1.7 to address credential exposure across redirect origins.

### Upgrade Notes

No database migration or configuration changes are required. If SMTP is configured, send a test message from Settings → Email after upgrading.

## 3.2.4 - 2026-10-21

### Changed

* Update Next.js to 16.4.2, Zod to 4.6.7, and Vitest and its coverage provider to 5.0.5.

### Fixed

* Update React and ReactDOM together to 19.3.1 to keep application rendering and tests compatible.

### Upgrade Notes

No database migration or configuration changes are required when upgrading from 3.2.3.

## 3.2.3 - 2026-10-14

### Security

* Require a private Server Actions key at runtime in production containers, so a published image cannot fall back to its embedded build key.
* Use a disposable build key for each release instead of embedding the repository's reusable GitHub Actions secret in release images.

### Upgrade Notes

No database migration is required. Set `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` before starting a production container. Existing Compose installations with this value in `.env` need no configuration change.

## 3.2.2 - 2026-10-14

### Added

* Publish the MIT license and private security reporting instructions.

### Changed

* Update the mail and icon dependencies, Node.js types, and GitHub Actions.
* Open the documentation's repository link in a new tab.

### Security

* Guard development tooling against deeply nested brace patterns.

### Upgrade Notes

No database migration or configuration changes are required. If SMTP is configured, send a test message from Settings → Email after upgrading.

## 3.2.1 - 2026-10-08

### Changed

* Update passkey, email, database, icon, and build dependencies, including Next.js 16.4.0.

### Security

* Update image processing and source map packages to address reported production dependency vulnerabilities.

### Upgrade Notes

No manual upgrade steps required.

## 3.2.0 - 2026-10-01

### Added

* Customize the admin sidebar logo and text for light and dark themes.
* Reset a local account password by email when SMTP is configured.

### Changed

* Refresh the Surls logo, typography, and theme styling across the app, site, and documentation.
* Move backup-code verification and other sensitive profile actions into focused confirmation dialogs.

### Fixed

* Request one fresh OIDC sign-in when an older provider session lacks MFA evidence, while retaining the Surls TOTP challenge when fresh sign-in still lacks it.
* Keep the static site's hero card styled when a browser has an older cached stylesheet.

### Upgrade Notes

No manual upgrade steps required.

## 3.1.1 - 2026-09-29

### Security

* Update `fast-uri` to 3.1.8 to address inconsistent host case normalization.

### Fixed

* Update transitive `brace-expansion` packages, including the versions used by the development toolchain.

### Upgrade Notes

No manual upgrade steps required.

## 3.1.0 - 2026-09-29

### Added

* Refresh the default public homepage and Surls branding, including a single control that cycles through light, system, and dark appearance.
* Provide a visual QA report and screenshots for the default public and admin pages.

### Fixed

* Keep dashboard actions and link destinations readable at tablet and laptop widths, improve dark danger-button contrast for saved 3.0 palettes, and make mobile icon actions and the new-link dialog easier to use.
* Restore navigation from the not-found page, follow the selected appearance on built-in unavailable pages, and eliminate chart rendering warnings.
* Update `@simplewebauthn/server`, `lucide-react`, `tsx`, `vitest`, and `@vitest/coverage-v8` together.

### Upgrade Notes

No manual upgrade steps required.

## 3.0.0 - 2026-09-28

### Added

* Configure SMTP delivery and send a test message from Settings → Email. Verification codes can be sent to the current email address when an account does not use TOTP.
* Generate backup codes during TOTP enrollment and require confirmation that they were saved before enabling the authenticator.
* Test the saved Surls URL and API token from the WordPress plugin settings without creating a link.

### Security

* Require fresh, session-bound verification for sensitive profile changes, TOTP and passkey management, and external account connections.
* Check request origins and apply shared limits to sign-in, link creation, and uploads; bound DNS checks and harden redirect validation.
* Protect external integration credentials, prevent bearer-token delivery over HTTP from the WordPress client, and remove the public fallback privacy key from YOURLS imports.

### Upgrade Notes

Before upgrading the WordPress plugin, replace any `http://` Surls base URL in **Settings → Surls** with a working `https://` URL and confirm that the site has valid TLS. The plugin now rejects HTTP API URLs to protect its bearer token; link creation with an old HTTP URL will stop working. No database migration is required. To enable email verification for accounts without TOTP, configure SMTP in Settings → Email or set the optional `SMTP_*` environment variables. Existing environment settings remain available until overridden in the dashboard.

## 2.1.1 - 2026-09-25

### Fixed

* Make the Profile page's Connect button open external sign-in providers again when they use a different domain.

### Upgrade Notes

No manual upgrade steps required. Existing external provider settings remain unchanged.

## 2.1.0 - 2026-09-25

### Added

* Open an installed iPhone or Android web app on the page where it was added to the home screen.
* Generate readable callback URLs for new external sign-in profiles from their client IDs, and offer an inline copy button after the client ID is entered.

### Changed

* Preview uploaded or pasted OpenID Connect logos before saving, with a reset control for the built-in logo.

### Fixed

* Keep existing provider callback URLs stable when editing a client ID and distinguish new client IDs that would otherwise produce the same URL.
* Clear invalid logo file selections so they are not submitted later.

### Upgrade Notes

No manual upgrade steps required. Existing provider callback URLs remain unchanged. For a new provider profile, register the exact callback URL shown in its editor with the identity provider.

## 2.0.0 - 2026-09-24

### Added

* Show the approximate city alongside the region and country for active sessions when a trusted proxy supplies it.
* Include screenshots of the default setup and asetho.link's custom public page and admin theme colors in the README.

### Changed

* Consolidate Compose installation, upgrade, backup, and external sign-in guidance; warn that the macOS Share app is unsigned.
* Remove the obsolete 1Panel-specific installer and tracked visual-audit preview files.

### Fixed

* Decode Cloudflare's encoded city names and discard malformed values before showing or storing session locations.

### Upgrade Notes

The 1Panel-specific installer is no longer in the repository. Existing installations may keep their current Compose files for this update. If switching to the root Compose setup, preserve the existing PostgreSQL volume name, uploads and webroot paths, and application secrets; see `docs/deployment.md`. Run the included database migration before starting this version; standard Compose startup applies it automatically. To display cities, enable `TRUST_PROXY` only behind a trusted proxy that replaces incoming location headers. Existing sessions may show their previous location until they are used again.

## 1.15.0 - 2026-09-24

### Added

* Configure multiple profiles for each external sign-in provider, with separate credentials and labels.
* Preview the default and uploaded custom login pages at `/login-dev` when the dev preview setting is enabled.
* Show approximate session locations from trusted proxy headers and identify local/Tailscale connections as Local network.

### Changed

* Use compact admin action buttons and full-width login actions with matching smaller icons.
* Keep provider editing in its drawer, return there after saving, and offer Edit/Remove actions with removal confirmation.
* Keep built-in provider logos for hosted services; custom logos remain available for custom OpenID Connect profiles.
* Skip an enabled Surls TOTP challenge only when the external provider confirms completed MFA. Reuse valid provider SSO sessions; password sign-in retains Surls 2FA.

### Fixed

* Protect the last external provider even when the acting admin has no linked provider, and keep login previews non-submitting before JavaScript loads.
* Apply uploaded login-theme colors to secondary button borders, hover, and keyboard focus.
* Align active-session details at the top of their cards.
* Close unused page-title response connections, isolate malformed passkey traffic from other users, preserve equivalent encoded upload references, and clean signing material before artifact publication.
* Update dependencies, including Next.js 16.3.6, SimpleWebAuthn 14, and matching Vitest 5 coverage support.

### Upgrade Notes

Run the included database migrations before starting this version; standard Compose startup applies them automatically. Existing external-provider settings are retained. To avoid duplicate MFA prompts, configure the OIDC provider to report completed MFA in its ID-token `amr` claim as described in `docs/external-sign-in.md`; otherwise accounts with Surls TOTP enabled still require their Surls code. Configure trusted proxy location headers to display public session regions/countries; session IP addresses are not stored. The `/login-dev` preview stays disabled unless explicitly enabled for dev.

## 1.14.8 - 2026-07-15

### Security

* Scoped link archive and restore mutations to the owning user while preserving site-admin management.
* Forced uploaded active content to download instead of rendering in the browser.
* Hardened pending-login redirect validation against slash-backslash redirects.

### Fixed

* Added regression coverage for link ownership, upload download disposition, and pending-login redirect handling.

### Upgrade Notes

No manual upgrade steps required.

## 1.14.7 - 2026-07-14

### Security

* Removed `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` from Docker build arguments and image environment metadata. Production builds now use BuildKit secrets, and Compose deployments mount the key at runtime.

### Fixed

* Added regression coverage for Docker, Compose, CI, and entrypoint secret handling.

### Upgrade Notes

No manual upgrade steps required. Set `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` in the deployment environment before building or starting the Compose stack.

## 1.14.6 - 2026-07-07

### Changed

* Updated Dependabot-managed development dependencies and CI actions: @types/node 25.9.3, eslint-config-next 16.2.9, lucide-react 1.18.0, vitest 4.1.9, and @vitest/coverage-v8 4.1.9.
* Updated GitHub Actions used by CI and Docker publishing: actions/checkout 7.0.0, docker/metadata-action 6.2.0, docker/build-push-action 7.3.0, docker/setup-buildx-action 4.2.0, and docker/login-action 4.4.0.

### Security

* Enabled GitHub Dependabot vulnerability alerts and automated security update PRs for the repository.

### Upgrade Notes

No manual upgrade steps required.

## 1.14.5 - 2026-07-07

### Added

* Added a profile setting for choosing which side the mobile admin menu opens from.
* Added backup-code last-generated timestamps and confirmation before regenerating backup codes.

### Changed

* Refined mobile admin navigation styling so the drawer follows the saved sidebar theme colors more closely.
* Dimmed page content behind the mobile admin menu and removed the old active-shadow styling token.
* Improved responsive admin table actions, dashboard table alignment, link-list summaries, and user security pills.
* Showed full recent-click referrer URLs instead of reducing them to the referring domain.

### Fixed

* Kept profile security success messages and backup-code result panels from stretching across the full section.
* Fixed backup-code action test typing after the profile security updates.

### Upgrade Notes

Run database migrations before starting the new version so mobile menu side preferences can be stored.

## 1.14.4 - 2026-07-06

### Fixed

* Kept admin link form labels left-aligned in modal layouts.
* Made recent-click IP addresses quiet links to IP lookup details.
* Left-aligned click counts in the admin links table.
* Restored QR help icon contrast in light-mode modals.

### Upgrade Notes

No manual upgrade steps required.

## 1.14.3 - 2026-07-01

### Fixed

* Cleaned up admin links table sort headers so inactive sort controls no longer crowd adjacent column labels.
* Widened the admin links Short URL column so keyword-style aliases remain readable alongside QR actions.

### Upgrade Notes

No manual upgrade steps required.

## 1.14.2 - 2026-07-01

### Changed

* Moved Style Reference theme and structural token panels below the component examples and collapsed them by default.
* Tightened the admin links table so destination text truncates before fixed metadata and action columns drift out of alignment.

### Upgrade Notes

No manual upgrade steps required.

## 1.14.1 - 2026-07-01

### Fixed

* Restored normal Copy and Share button icon/text layout in dense admin table action cells.
* Removed deprecated compatibility-token cards from the Theme Editor drawer.
* Removed Theme Editor reset-to-built-in-default controls, keeping only reset controls for unsaved field changes.

### Upgrade Notes

No manual upgrade steps required.

## 1.14.0 - 2026-07-01

### Added

* Added a canonical CSS and visual-style audit with a local preview artifact.
* Added read-only structural visual-token documentation for typography, spacing, radius, controls, tables, shadows, motion, layers, and breakpoints.
* Added Theme Editor search, group filtering, and saved-change indicators.
* Added shared dense table variants for admin links, users, API tokens, dashboard tables, recent clicks, and style reference samples.

### Changed

* Grouped admin Tools into tabs for creation, tokens, import/export, utilities, and system information.
* Split new admin table and Theme Editor styling into focused CSS layers outside the legacy global stylesheet.

### Fixed

* Kept link-list timestamps, numeric cells, and row actions aligned while giving destinations more space at normal zoom.
* Derived the standalone redirect fallback palette from dashboard theme defaults.
* Added reduced-motion and forced-colors coverage for core admin UI primitives.

### Upgrade Notes

No manual upgrade steps required.

## 1.13.9 - 2026-06-30

### Fixed

* Added upload storage settings and volume wiring to the root Docker Compose deployment.

## 1.13.8 - 2026-06-30

### Added

* Added Tools upload-and-shorten support for storing admin uploads and creating short links to `/uploads` files.

### Fixed

* Kept admin link-list action controls on one line at normal desktop zoom.

## 1.13.7 - 2026-06-30

### Fixed

* Fixed admin link-list column sizing so Created timestamps, status, clicks, and action controls line up while long destinations truncate.

## 1.13.6 - 2026-06-30

### Added

* Added per-user display timezone preferences with the app-wide timezone retained as the default.
* Added admin controls for editing user timezone preferences and profile controls for choosing a personal timezone.
* Added API token source snapshots on links created through the API.
* Added a WordPress link creator helper plugin for creating Surls links from WordPress.

### Changed

* Used the resolved viewer timezone for admin timestamps, link history, recent clicks, profile passkeys, link lists, and user dates.
* Added created-date display and created-date sorting on the admin link list.
* Clarified the Settings timezone field as the app-wide default timezone.

### Upgrade Notes

Run database migrations before starting the new version so user timezone preferences and API token source snapshots are added.

## 1.13.5 - 2026-06-29

### Added

* Saved each user's link-list and recent-click row counts so the chosen rows per page persist across sessions.

### Changed

* Removed the git hash from the admin sidebar version label.

### Upgrade Notes

Run database migrations before starting the new version so user row-count preferences are added.

## 1.13.4 - 2026-06-28

### Added

* Added directive-specific CSP extra-source environment variables for multi-server installs.

### Changed

* Truncated long destination titles and URLs in admin link tables with full text available on hover.
* Kept graph tab styling aligned with the shared segmented-control theme controls.

### Fixed

* Removed the extra location-chart helper line.
* Treated imported `direct` referrer labels as Direct traffic instead of listing them as top referrers.

### Upgrade Notes

No manual upgrade steps required.

## 1.13.2 - 2026-06-22

### Fixed

* Removed the Turnstile challenge widget after successful verification so only the sign-in form remains visible.
* Added a CSS guard so component display rules cannot keep a verified Turnstile gate visible.

### Upgrade Notes

No manual upgrade steps required.

## 1.13.1 - 2026-06-22

### Fixed

* Hid password login fields until the Turnstile security check succeeds.
* Centered the Turnstile challenge box and removed the extra completed-check message after verification.

### Upgrade Notes

No manual upgrade steps required.

## 1.13.0 - 2026-06-22

### Added

* Added optional Cloudflare Turnstile protection before password login forms load.
* Added server-side Turnstile verification for password login attempts when Turnstile keys are configured.

### Changed

* Documented Turnstile configuration for local, Docker Compose, and 1Panel installs.
* Updated the app content security policy to allow the Cloudflare Turnstile challenge script, frame, and verification traffic.

### Upgrade Notes

Set both `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` to enable Turnstile. Leave both empty to keep the existing login flow.

## 1.12.6 - 2026-06-20

### Fixed

* Kept the admin sidebar stationary while the Theme Editor drawer is open by only tightening the main content column.

### Upgrade Notes

No manual upgrade steps required.

## 1.12.3 - 2026-06-19

### Fixed

* Made Theme Editor hiding slide the drawer to the right while keeping a compact restore handle available.
* Added collapsible admin navigation in mobile and Theme Editor preview layouts.
* Derived keyboard focus rings automatically from the active theme instead of exposing them as editable colors.
* Normalized form control heights and style-reference pill samples across narrow views.
* Matched historical range controls to the statistics tab styling.
* Moved the short URL external-open icon to the left of the shortcode.

### Upgrade Notes

No manual upgrade steps required.

## 1.12.2 - 2026-06-18

### Fixed

* Restored link statistics controls to a tab-strip layout while keeping their colors editable from the theme editor.
* Made the Theme Editor drawer condense the live admin page into a mobile-style preview while it is open.
* Matched toast notification close icons to the toast text color.

### Upgrade Notes

No manual upgrade steps required.

## 1.12.1 - 2026-06-18

### Fixed

* Made empty countries more visible on traffic maps while still using the editable map palette.
* Increased pie-chart slice contrast for clearer chart previews and analytics charts.
* Normalized sample pill and action-button height/radius on the style reference page.

### Upgrade Notes

No manual upgrade steps required.

## 1.12.0 - 2026-06-17

### Added

* Added dashboard theme export and import controls.
* Added a style reference page with live theme coverage examples and Theme Editor drawer support.
* Added editable notice-toast colors alongside success and error toast colors.
* Added a permanent API token expiration option plus admin token deletion.

### Changed

* Bookmarklet popups now use a smaller window and show created links with a cleaner ShortURL-created summary.
* Theme graph previews now derive pie slices from the main graph color.
* 2FA setup now has a cancel path, tighter code entry layout, and QR-only framing.
* Backup-code results close after saved confirmation or deletion.

### Fixed

* Link checker results now use shared toast notifications.
* Historical tab inactive labels and map intensity colors are clearer across themes.
* Admin pills, settings status pills, action controls, placeholders, and form controls are more consistently themed.

### Upgrade Notes

No manual upgrade steps required.

## 1.11.0 - 2026-06-17

### Added

* Added support for a custom `unavailable.html` public page for archived, disabled, expired, and click-limited short URLs.

### Changed

* Admin tables now adapt into labeled cards on mobile so links, users, API tokens, recent clicks, and dashboard tables fit small screens.
* The Theme Editor now opens cleanly from `?themeEditor=open` without starting minimized from saved browser state.

### Fixed

* Allowed AddToAny stats requests through the app content security policy.
* Tightened mobile modal sizing and close-button layout.

### Upgrade Notes

No manual upgrade steps required.

## 1.10.1 - 2026-06-17

### Fixed

* Updated the production dependency lockfile so Hono resolves to the patched `4.12.25` release.

### Security

* Cleared the npm audit finding for Hono advisories affecting CORS middleware and selected adapter/static-serving paths.

### Upgrade Notes

No manual upgrade steps required.

## 1.10.0 - 2026-06-16

### Added

* Added scoped API tokens with configurable expiration.
* Added configurable click-event and audit-log retention settings.
* Added startup cleanup for stale raw IP addresses, click events, and audit logs.
* Added hardening tests for token scope, retention cleanup, API imports, stats exports, and raw IP visibility.

### Changed

* API token creation now offers supported expiration choices and stores token scopes.
* Click stats exports and link detail pages only expose raw IP addresses to admins.
* Bulk imports now validate destination URLs with the same safety checks used by link creation.
* Typechecking now removes generated Next type conflict files before running.

### Fixed

* Tightened trusted-proxy parsing so forwarded IP headers are only honored from configured trusted proxy addresses.
* Hardened destination validation against private/internal IP destinations and DNS results.
* Blocked unsafe destination URLs during link edits and API-created links.

### Security

* Existing API tokens are migrated to the `links:create` scope.
* Raw IP addresses are purged after 30 days while longer click-event and audit-log retention remain configurable.
* Non-admin users no longer receive raw IP addresses in link detail views or stats CSV exports.

### Upgrade Notes

Run database migrations before starting the new version so API token scope and expiration columns are added. Review `API_TOKEN_DAYS`, `CLICK_EVENT_RETENTION_DAYS`, and `AUDIT_LOG_RETENTION_DAYS` for your retention policy.

## 1.9.0 - 2026-06-15

### Added

* Added a live Theme Editor drawer that can stay open while browsing admin pages.
* Added admin toast notifications with editable success and error colors plus live test buttons.
* Added theme controls for links, pills, status badges, graph colors, map colors, and danger actions.
* Added AddToAny universal share menus with prioritized services for share actions.
* Added an admin dashboard-theme API endpoint for saving and resetting theme changes without leaving the current page.

### Changed

* Theme editing is grouped into light and dark mode tabs with collapsed color sections.
* Theme saves now use in-page toasts and keep the user on the current admin view.
* Admin pages, bookmarklet pages, buttons, badges, links, and charts now use the expanded dashboard theme tokens.
* Link creation now uses clearer button text and returns to the created link detail page.
* Backup-code and 2FA login screens have clearer layout and action styling.

### Fixed

* Improved chart hover alignment and date label positioning.
* Fixed bookmarklet handling so the bookmark can run without React blocking the `javascript:` URL.
* Removed extra historical chart helper text and tightened chart spacing.
* Cleaned up duplicate link color styling across admin pages.

### Security

* Kept destructive link deletion restricted to admins while retaining archive actions for normal users.

### Upgrade Notes

No manual upgrade steps required.

## 1.8.0 - 2026-06-13

### Added

* Added dedicated Theme Editor and Favicon Editor pages from Settings.

### Changed

* Settings now links to separate editors and shows compact editor summary cards.
* Favicon uploads now return to the Favicon Editor and keep save/reset actions together.
* Bookmarklet creation now follows the active dashboard theme and hosted favicon branding.
* Dashboard theme color fields now show an inline reset control after edits.

### Fixed

* Favicon status cards keep status badges anchored at the bottom-right with previews visible.

### Security

* No security changes.

### Upgrade Notes

No manual upgrade steps required.

## 1.7.0 - 2026-06-13

### Added

* Added dashboard theme customization with separate light and dark palettes.
* Added web app name controls and mobile-style previews for generated manifests.
* Added backup-code copy, download, saved-confirmation, and admin-only delete controls.

### Changed

* Favicons can now be added or replaced one file at a time without re-uploading the full package.
* Favicon status cards now show previews, cleaner status labels, and collapsible custom-page snippets.
* The admin sidebar now uses the hosted favicon when available and shows the current Surls version.
* The bookmarklet now uses a stable `ShortenURL` drag title and clearer helper text.
* The passkey setup field now uses muted password-manager examples instead of a prefilled name.

### Fixed

* Backup-code generation now uses first-time wording when no unused codes exist.
* Custom login placeholder text is styled as muted guidance across themes.

### Security

* Added a dedicated audit action for admin backup-code deletion.
* Refreshed dependency lockfile entries and confirmed `npm audit` reports no vulnerabilities.

### Upgrade Notes

Database migrations run automatically in Docker deployments.

## 1.6.0 - 2026-06-13

### Added

* Added admin-managed favicon uploads for modern browser icons and app manifests.
* Added hosted favicon URLs and a copyable snippet for custom public pages.

### Changed

* Settings now summarizes active custom pages instead of showing the old public webroot upload controls.

### Fixed

* Removed the cookie consent popup from the app shell.

### Upgrade Notes

No manual upgrade steps required.

## 1.5.2 - 2026-06-12

### Fixed

* Added mobile browser theme metadata so Safari and other mobile browser chrome can better match Surls pages.

### Upgrade Notes

No manual upgrade steps required.

## 1.5.1 - 2026-06-12

### Changed

* Improved the 2FA login screen with six separate authenticator-code boxes that support typing, paste, and browser one-time-code autofill.

### Upgrade Notes

No manual upgrade steps required.

## 1.5.0 - 2026-06-12

### Added

* Added a project versioning policy for future release decisions.
* Added admin destination warnings for HTTP, IP-literal, punycode, and userinfo-style URLs.
* Added redirect privacy handling for `DNT: 1` and `Sec-GPC: 1` requests.
* Added redirect analytics burst protection for high-volume click traffic.

### Changed

* Redirect and unavailable responses now send no-store cache headers so edited, disabled, expired, and click-limited links are not cached incorrectly.
* Privacy opt-out requests skip detailed click rows while preserving aggregate click-limit behavior where needed.

### Fixed

* Prevented high-volume redirect traffic from writing unlimited detailed analytics rows for the same link and visitor source.
* Logout now returns users to the standalone admin login page.

### Security

* Reduced detailed analytics collection for privacy opt-out requests.
* Added lightweight admin warnings for destination URLs that are easier to misread or misuse.

### Upgrade Notes

No manual upgrade steps required.
