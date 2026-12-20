# Building a Secure CI/CD Pipeline (`DBU/00951/17`)

**Course:** Secure Software Development (Chapter 6)  
**Instructor:** Habtamu Zewdu (MSc)  
**Student:** Nebyu (`DBU/00951/17`)  
**Status:** All 9 CI/CD Security Checks Passing on `main` (Branch Protection Enabled)

## Live Pull Request Evidence (Deliverables 1–4 + Capstone)

| Deliverable | Pull Request | Result | What It Proves |
| :--- | :--- | :--- | :--- |
| **Deliverable 1** | [PR #2](https://github.com/nebyu11/secure-pipeline-assignment-DBU-00951-17/pull/2) | **Red X** | `Gitleaks Secret Scan` blocked hardcoded `AWS_KEY` & `DB_PASSWORD` in `config.js` |
| **Deliverable 2** | [PR #3](https://github.com/nebyu11/secure-pipeline-assignment-DBU-00951-17/pull/3) *(merged)* | **Green ✓** | Remediated `config.js` using `process.env.AWS_KEY` & clean commit history |
| **Deliverable 3** | [PR #5](https://github.com/nebyu11/secure-pipeline-assignment-DBU-00951-17/pull/5) | **3× Red X** | `Semgrep SAST`, `Trivy SCA (CRITICAL,HIGH)` (`lodash@4.17.15`), and `Checkov IaC Scan` all failed |
| **Deliverable 4** | [PR #6](https://github.com/nebyu11/secure-pipeline-assignment-DBU-00951-17/pull/6) *(merged)* | **4× Green ✓** | Parameterized SQLi, upgraded `lodash@^4.17.21`, hardened `terraform/main.tf` |
| **Parts 3 & 4** | [PR #7](https://github.com/nebyu11/secure-pipeline-assignment-DBU-00951-17/pull/7) *(merged)* | **9× Green ✓** | `security-policy.yaml`, Hard + Soft container gates (SARIF), `build-and-test`, `dast-scan` (`needs:`) |

## Key Pipeline Files
- `.github/workflows/security.yml` — Complete 8-job DevSecOps pipeline (Gitleaks, Semgrep, Trivy FS, Checkov, Build & Unit Test, Hard Gate, Soft Gate + SARIF, dependent OWASP ZAP `dast-scan`)
- `.gitleaks.toml` — Extends default rules to also catch hardcoded `AWS_KEY` / `DB_PASSWORD` training literals
- `security-policy.yaml` — Policy-as-Code thresholds (Hard Gate, Soft Gate, 30-day expiring exception, path overrides)
- `Dockerfile` — Hardened multi-stage `node:22-alpine` image (strips build-time `npm`/`tar`, runs as non-root `USER node`)
- `config.js` — Environment-variable secret loading (`process.env.AWS_KEY`)
- `app.js` — Parameterized Express + SQLite3 application
- `terraform/main.tf` — Hardened AWS S3, least-privilege IAM, and restricted Security Group

## Real-World Engineering Fixes Applied
1. Added `.gitleaks.toml` because Gitleaks v8 allowlists AWS documentation key `AKIAIOSFODNN7EXAMPLE` by default.
2. Pinned `aquasecurity/trivy-action@v0.36.0` (exact `v`-prefixed tag) and added `p/javascript` to Semgrep alongside `p/security-audit`.
3. Resolved `CVE-2026-73566` (caught live by our Hard Gate in `node:20-slim`'s bundled `node-tar`) via a multi-stage `node:22-alpine` runtime image removing `npm`/`tar`.
4. Upgraded `zaproxy/action-baseline` to `@v0.15.0` to replace GitHub's retired v3 artifact uploader.
