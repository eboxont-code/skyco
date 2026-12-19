# SkyCo working roadmap

This is the current delivery list. Historical implementation details remain in Git history; this file tracks only work relevant to the three-tool mobile-first product.

## Current branch: mobile-first app hub

- [x] Rebuild the home screen as a compact three-tool launch surface.
- [x] Add persistent phone navigation with Home, Chronos, Grocery and Float.
- [x] Respect phone safe areas and reserve space for bottom navigation.
- [x] Use desktop header navigation and a wider responsive grid above the phone breakpoint.
- [x] Align product registry, navigation, FAQ copy and app manifest shortcuts.
- [x] Align title, description, canonical, FAQ, SoftwareApplication and ItemList metadata.
- [x] Align Privacy, Security and Terms with current tool behaviour.
- [x] Remove obsolete product modules, screens, assets, API routes and old documentation.
- [ ] Verify phone, tablet and desktop renderings in the Vercel preview.
- [ ] Run accessibility review at 200% text scale and with keyboard and screen reader.
- [ ] Run website CI: lint, tests and production build.
- [ ] Verify removed routes are absent from output and return the expected not-found response.

## Quality gates

- Never weaken a check to hide a failure.
- Do not claim tests, build, device coverage or SEO validation until they have actually run.
- Update sitemap and structured data whenever the published registry changes.
- Keep privacy/security language grounded in implementation.
- Keep the Android scaffold clearly labelled as uncompiled until its native host project exists.
