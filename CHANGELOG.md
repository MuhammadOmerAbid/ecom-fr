# Changelog

All notable changes to **Decor Storefront** will be documented in this file.

This project adheres to [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added
- Initial project scaffold with Next.js 14 App Router and TypeScript
- Tailwind CSS and shadcn/ui design system setup
- NextAuth.js v5 authentication (email/password and Google OAuth)
- Server-side RBAC middleware protecting `/admin/*` routes
- Customer storefront pages: homepage, product listing, product detail, cart, checkout, account
- Admin panel pages: dashboard, products, inventory, orders, customers, reports
- Stripe Elements integration for checkout payment UI
- Drag-and-drop product image uploader (Cloudinary)
- Persistent cart (database-backed for users, cookie-based for guests with auto-merge on login)

---

## [0.1.0] - 2026-06-29

### Added
- Repository initialised
- README, CONTRIBUTING, CHANGELOG, LICENSE, CODE_OF_CONDUCT, SECURITY documents added
- GitHub issue templates (bug report, feature request) and PR template added
- CI workflow (lint, typecheck, test, build) configured

[Unreleased]: https://github.com/your-org/ecom-fr/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/your-org/ecom-fr/releases/tag/v0.1.0
