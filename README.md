# Secure CI/CD Pipeline Assignment (`DBU/00951/17`)

**Course:** Secure Software Development (Chapter 6)  
**Instructor:** Habtamu Zewdu (MSc)  
**Student:** Nebyu (`DBU/00951/17`)  
**Repository:** `nebyu11/secure-pipeline-assignment-DBU-00951-17`

## Pipeline Architecture
This repository demonstrates an end-to-end automated DevSecOps CI/CD pipeline using GitHub Actions:

1. **Part 1 — Secret Scanning:** Gitleaks (`fetch-depth: 0`) blocking hardcoded credentials on PRs.
2. **Part 2 — SAST, SCA & IaC Scanning:** Semgrep (`p/security-audit`), Trivy FS (`CRITICAL,HIGH`), and Checkov (`terraform/`).
3. **Part 3 — Security Gates & Thresholds:** Policy-as-Code (`security-policy.yaml`) + Two-Job Container Gate (Hard Gate `exit-code: '1'`, Soft Gate `exit-code: '0'` + SARIF upload to Security Tab).
4. **Part 4 — DAST Capstone Stage:** Dependent `dast-scan` job (`needs: build-and-test`) running OWASP ZAP (`zaproxy/action-baseline@v0.12.0`) with `if: always()` artifact upload.

## Files
- `config.js` — Environment-variable secret loading (`process.env.AWS_KEY`)
- `app.js` — Express application (remediated parameterized query route)
- `terraform/main.tf` — Hardened AWS Terraform infrastructure (private S3, least-privilege IAM, restricted SG)
- `Dockerfile` — Container image (`FROM node:20-slim`)
- `security-policy.yaml` — Risk-based Policy-as-Code thresholds with expiring CVE exception
- `.github/workflows/security.yml` — Automated CI/CD security pipeline
