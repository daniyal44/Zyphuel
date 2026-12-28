# Security Policy

## Supported versions

Zyphuel is a continuously deployed web application. Only the current `main`
branch and the live deployment are supported with security fixes.

| Version | Supported |
| :--- | :--- |
| `main` (latest) | ✅ |
| Older commits / forks | ❌ |

## Reporting a vulnerability

**Please do not report security vulnerabilities through public GitHub issues,
discussions, or pull requests.**

Send a private report to **m.daniyalkhan490@gmail.com** with the subject line
`[SECURITY] Zyphuel — <short summary>`.

Please include as much of the following as you can:

- A description of the issue and the affected URL, route, component, or file
- Steps to reproduce, including any proof-of-concept code or requests
- The impact you believe the issue has (data exposure, order manipulation,
  denial of service, etc.)
- The browser, OS, and environment you tested in
- Whether you would like to be credited, and under what name

If you prefer, you can also use GitHub's private vulnerability reporting
(**Security** tab → **Report a vulnerability**) when it is enabled on the
repository.

## What to expect

- **Acknowledgement** within 3 business days.
- **An initial assessment** within 7 business days, including severity and a
  rough remediation timeline.
- **Updates** as the fix progresses; we will tell you before any public
  disclosure.
- **Credit** in the release notes if you want it, after the fix ships.

Please give us a reasonable window to fix the issue before disclosing it
publicly. We will coordinate a disclosure date with you.

## Scope

In scope:

- The Zyphuel web application and its source code in this repository
- Client-side order flow, pricing logic, and invoice/barcode generation
- Prerendering, SEO metadata, and static asset handling
- The GitHub Actions workflow and repository configuration
- Exposed secrets, credentials, or personal data in the repository or build
  output

Out of scope:

- Denial-of-service or volumetric attacks against the live site
- Social engineering of maintainers or customers
- Spam, content, or SEO-ranking complaints
- Vulnerabilities in third-party dependencies that are already publicly known
  and have no exploit path in this project (report those upstream, but do tell
  us if Zyphuel is affected)
- Findings that require physical access to a customer's device
- Automated scanner output without a demonstrated impact

## Safe harbor

We will not pursue legal action against researchers who:

- Make a good-faith effort to avoid privacy violations, data destruction, and
  service disruption
- Only test against accounts and data they own or have explicit permission to use
- Report findings privately and give us reasonable time to remediate before
  public disclosure

## Handling secrets

Never commit API keys, tokens, `.env` files, or customer data. The repository
ignores `.env`; use `.env.example` as the template. If you accidentally commit a
secret, tell us immediately so the credential can be rotated — deleting the file
in a later commit is not enough, because it remains in the Git history.

## Dependency updates

Dependency vulnerabilities can be reported through the same private channel.
Please include the package name, installed version, advisory ID if available, and
the code path that uses it.
