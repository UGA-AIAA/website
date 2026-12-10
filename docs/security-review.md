# Website publishing security review

Reviewed December 9, 2026. Repository: UGA-AIAA/website. Scope: source, GitHub Actions, GitHub Pages, the Google Sites preview, and operational ownership. This is a configuration review, not a penetration test or a guarantee against compromise.

## Recommended publishing process

### Follow-up verification

The follow-up review enabled and read back private vulnerability reporting, the dependency graph, Dependabot alerts, secret scanning and repository push protection in GitHub. No paid AI scanning was enabled. The active `Protect production main` ruleset now requires pull requests, the GitHub Actions `validate` check, an up-to-date branch and resolved conversations; it blocks force pushes and deletion. Its bypass list is empty. Required approvals remain zero so the existing maintainer can use the checked-PR process without a second reviewer. Independent review remains dependent on naming another trusted maintainer.

A direct HEAD request to the Pages homepage returned HTTP 200 and HSTS. It did not return CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy or X-Frame-Options headers. These observations describe the reviewed response, not every URL or future deployment.

This PR adds a meta-delivered CSP restricting scripts to this site and frames to the three reviewed providers. It replaces Instagram's parent-page embed loader with a sandboxed cross-origin iframe and sandboxes LinkedIn and calendar frames. It also adds a referrer policy and generated-page checks rejecting inline/external scripts, inline event handlers, JavaScript URLs and unsafe frames. Negative fixtures verify those checks actually reject the unwanted cases. Browser verification after deployment confirmed that Instagram and LinkedIn content render, the shared calendar loads its schedule, and the program filter works. The browser has no WebGL 2, so the CAD fallback message was verified but full 3D rendering remains unverified in this environment. Meta CSP does not supply the missing response-only controls.

### Verified controls and remaining boundaries

- PR #1 merged through the protected branch after successful validation. The resulting `main` build and Pages deployment succeeded.
- Actions now permit the owner's actions and GitHub-created actions; unrelated Marketplace creators are not automatically allowed. Full-length action commit pinning is enforced in settings. The default token remains read-only, and Actions cannot create or approve PRs by default.
- All external contributors require approval before their PR workflows can run. This approval concerns running CI; it does not grant permission to merge or deploy.
- Repository access lists zero human collaborators and zero deploy keys. The only listed GitHub App is the ChatGPT Codex Connector. This inventory does not audit every account-level token, session or recovery method.
- The live page was checked for its meta CSP and had no third-party scripts in the parent document. Provider scripts still run inside their sandboxed frames. Google Fonts remains an external stylesheet/font dependency.
- Automated checks passed for 60 HTML files and 517 local anchor references. Active-content checks passed, including safe and negative fixtures.
- Account authentication was reviewed separately. Account-specific findings and credential setup tasks are shared privately with the owner; no credential material or recovery details are stored here. Google Sites ownership, sharing and account recovery remain separate follow-ups.

The current policy supports one maintainer: PRs and passing checks are mandatory, but independent approval is not. Naming a second trusted maintainer would allow a required independent review. Owners can still change repository policy, and Google Sites owners can replace the embed. These are administrative trust boundaries, not controls a website can remove.

Use a feature branch → pull request → passing validation → authorized merge to protected `main` → automatic Pages deployment. Keep the Google Sites page as a stable embed. Routine content updates should never require editing Google Sites or uploading files to a separate host.

A public repository lets visitors read and fork the code; it does not give them permission to merge or deploy. Publication authority comes from repository write/admin rights, installed apps, workflow permissions, and deployment rules. Treat the Google Sites owner and editors as a separate authority: they can replace the embed even if GitHub is protected.

## Initial observations before hardening

| Control | Evidence at review | Assessment |
| --- | --- | --- |
| Hosting | Pages uses GitHub Actions; HTTPS enforced | Correct starting point |
| Production environment | `github-pages` permits the `main` branch and no tags | Useful existing restriction |
| Branch protection | No classic branch rules listed; Rulesets says none created | Direct writes to `main` are not gated by a review/check rule |
| Deployment approval | Required reviewers unchecked; administrator bypass checked | Automatic deployment; no separate release approval |
| Build permissions | Contents read in validation/build; Pages and OIDC write only in deploy | Good separation; no persistent deployment token is needed |
| Checkout | Both validation and deployment explicitly read `main` | PR validation does not validate the proposed PR; a delayed event can build a newer commit |
| Import workflow | One-time import still has contents-write and pushes generated files to `main` | Unnecessary ongoing write path now that assets are imported |
| Action references | Actions referenced through mutable major-version tags | Pin reviewed action revisions |
| Browser dependencies | Google Fonts and Instagram script; LinkedIn, Instagram, calendar and model-viewer content | Review third-party runtime risk separately from GitHub access |
| Account security and Google Sites sharing | Not audited or changed | Do not assume 2FA, recovery readiness, or least-privilege editors |

## Proposed repository changes in this pull request

1. Validate a pull request's merge reference rather than `main`. Compare the checked-out revision with the event's commit before executing repository scripts. An event that has been overtaken by another push fails closed; the newer event can deploy. The named-ref checkout preserves compatibility with this repository's SHA-256 format.
2. Disable persisted Git credentials for read-only checkouts. Build jobs retain contents-read only; only the isolated deployment job receives Pages/OIDC write.
3. Explicitly restrict deployment builds to this repository's `main`. Retain the environment's existing `main` restriction as an independent control.
4. Replace the completed importer with a manually invoked, read-only asset verification workflow. It cannot commit or push.
5. Pin direct action references to commits resolved from the official `actions/*` repositories. Upgrade checkout, Node setup, and Python setup to their current v6 lines. Add weekly Dependabot PRs for action updates. Review transitive actions too: pinning a direct action does not automatically freeze every action it invokes.
6. Identify UGA-AIAA as code owner. This records ownership; it is not a permission barrier until repository settings enforce it.

The source controls described here were merged through PR #1. Repository rules and scanning settings were configured separately and are summarized in the follow-up verification. No credentials or Google Sites sharing permissions were changed.

## Highest-priority administrative controls

### Protect `main`

Create an active branch ruleset for `main`: require pull requests, require the uniquely named `validate` check from GitHub Actions, require the branch to be current before merging, require conversation resolution, block force pushes, and prevent deletion. Apply protections to administrators where supported; keep bypass rights narrow and documented. Test the rule with a harmless PR and an intentionally failing validation before relying on it. [1]

Do not require the production deployment to succeed before merging to `main`: this deployment runs after merge, so that rule would create a circular dependency. Avoid automatic merging of dependency PRs until their site behavior is checked.

If there is only one maintainer, require a PR and passing checks first. Independent approval requires a second trusted person with the appropriate repository access. Requiring UGA-AIAA to approve its own authored PR is not a workable independent-review process. Once another maintainer is designated, require one approval and code-owner review for publishing logic. Protect changes to `.github/`, scripts, and the ownership file itself. [2]

### Keep production authority narrow

Retain `github-pages` → selected branches → `main`, with no wildcard tags. Choose automatic deployment after a reviewed merge for the requested workflow. A second approval at deployment time is optional and would pause every release. If enabled, name real reviewers and decide explicitly whether administrators may bypass; do not create a self-review lockout. [3]

Review collaborators, GitHub Apps, OAuth authorizations, deploy keys, tokens, and webhooks. Remove unused access only after verifying its owner and purpose. Do not share the UGA-AIAA password among officers; prefer named accounts and a documented handover. Consider an organization with individual roles for long-term continuity. Do not grant new access merely to make a check pass.

### Protect the accounts

Use passkeys or a security key, with TOTP and a tested recovery method as appropriate. Store recovery codes in an officer-controlled password manager rather than this repository, chat, or website assets. Review active sessions and recovery email ownership. Secure the Google account that owns Sites as well as GitHub. Credential and recovery changes must be completed by the account owner. [4]

### Secrets and public information

Enable and verify repository secret scanning and push protection; do not infer their state from the repository being public. They detect supported patterns, not every confidential file. Review the public tree for private research, personal data and accidentally included documents. Never put tokens in JavaScript, GLB/JSON metadata, workflows, screenshots or logs. A leaked credential must be revoked/rotated; removing the latest file is insufficient because history and copies can remain. [5]

## Website-specific controls

The site is static and does not operate its own login database or upload endpoint. The most important threats here are unauthorized publishing, stolen accounts, compromised build actions, malicious browser dependencies, and replacement of the Google Sites embed. This assessment does not cover external form providers or linked Drive permissions.

Instagram's official script executes in the parent page before producing its iframe. Prefer a carefully tested direct embed or click-to-load integration if stronger isolation is needed; keep visible fallback links. Self-host reviewed font files and keep vendor licenses to reduce runtime dependencies. Pin and periodically review the model-viewer vendor bundle. Never add secrets to enable a public social embed.

A Content Security Policy should be tested against social embeds, fonts, dynamic model imports, blob URLs, inline styling and the Google Sites frame chain. Avoid an untested restrictive policy that breaks the redesign. CSP is defense in depth, not a replacement for safe DOM handling or reviewed source. HTML meta policies cannot enforce `frame-ancestors`; that requires a response header. A blanket frame denial would also break the intended Google Sites embed. [6]

If custom security headers, edge filtering or monitoring become a requirement, evaluate a host/proxy with explicit header controls while retaining GitHub as the source of truth. Do not assume an `_headers` file configures GitHub Pages. Preserve allowed Google Sites ancestors, including its intermediate frames, and test the exact embedding arrangement before changing hosting. [6][7]

Restrict Google Sites draft editing to named maintainers and disable editors' ability to publish, alter permissions or add people where appropriate. The UGA domain and Google Sites shell remain outside GitHub's enforcement boundary. Therefore, “only through GitHub” is enforceable for the embedded redesign's normal deployment path, not for every action a Google Sites owner or domain administrator could perform. [8]

## Release, recovery and verification

- Before merging: inspect the diff and action dependency changes; run build, JavaScript syntax, local URL/anchor checks, and representative browser checks. Review image credits and research claims separately from code checks.
- After merging: verify the deployment's commit matches the approved commit, check its artifact and Pages URL, then reload the Google Sites preview. Check desktop/mobile navigation, research links, social fallbacks and one model.
- On a bad release: revert the responsible commit with a new reviewed PR and allow the normal pipeline to deploy. Avoid force-pushing history or manually uploading a competing version. For an urgent takedown, an owner can unpublish Pages; document that exception.
- On compromise: stop publishing, revoke affected access, rotate exposed credentials, inspect workflow changes and deployments, then restore a reviewed commit. A functional website is not proof that credentials are safe.
- Monthly and at officer turnover: review access and third-party scripts, dependency PRs, security alerts, domain ownership, recovery readiness and a rollback exercise. Assign primary and backup maintainers explicitly.

## Sources

Primary documentation consulted on the review date:

1. [GitHub: protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
2. [GitHub: code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
3. [GitHub: deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
4. [GitHub: two-factor authentication](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication) and [recovery methods](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods)
5. [GitHub: push protection](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/prevent-future-leaks/enable-push-protection)
6. [OWASP: Content Security Policy](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) and [W3C CSP specification](https://www.w3.org/TR/CSP3/)
7. [GitHub: creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
8. [Google Sites: editor and publishing access](https://support.google.com/sites/answer/97934?hl=en)
9. [GitHub: secure Actions use](https://docs.github.com/en/actions/reference/security/secure-use) and [workflow events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)
10. [GitHub: Dependabot for Actions](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-on-actions)
