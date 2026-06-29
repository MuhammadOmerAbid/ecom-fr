# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 1.x     | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

If you discover a security vulnerability in this project, please report it responsibly:

1. **Email** the maintainer directly at **m.omerabid1@gmail.com** with the subject line `[SECURITY] Decor Storefront — <brief description>`.
2. Include the following in your report:
   - Description of the vulnerability
   - Steps to reproduce (proof-of-concept if applicable)
   - Potential impact assessment
   - Any suggested remediation
3. You will receive an acknowledgement within **48 hours**.
4. We aim to provide a resolution or mitigation plan within **7 days** for critical issues.

We will not take legal action against you for responsible disclosure, provided you:
- Give us reasonable time to respond before making any disclosure public
- Do not exploit the vulnerability beyond what is necessary to demonstrate it
- Do not access, modify, or delete data that does not belong to you

## Security Considerations for This Project

### Authentication
- NextAuth.js manages all sessions via signed JWTs that expire after 7 days.
- Admin routes are protected at the server middleware level — role is validated server-side on every request, never client-side only.
- Passwords are hashed using bcrypt with a minimum cost factor of 12.
- Login endpoints are rate-limited to 10 attempts per IP per 15 minutes.

### Payments
- Card data is handled entirely by **Stripe Elements** — no card numbers or CVVs ever reach our server.
- All Stripe webhook events are validated using `stripe.webhooks.constructEvent()` with the webhook signing secret before any processing occurs.

### Data
- All database queries use Prisma's parameterised query system — raw SQL injection is not possible through application code.
- Sensitive environment variables (database URLs, API keys, secrets) are stored in Vercel environment variables and are never committed to source control.

### Transport
- HTTPS is enforced on all routes by Vercel; HTTP requests are redirected automatically.
- CORS is configured to allow only the application's own domain.

## Out of Scope

The following are considered out of scope for this security policy:

- Vulnerabilities in third-party services (Stripe, Cloudinary, Vercel, Resend) — report these directly to those vendors.
- Issues requiring physical access to a user's device.
- Social engineering attacks.
- Denial of service attacks.
