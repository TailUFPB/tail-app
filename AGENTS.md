# TAIL Design System

Always read and follow [the Design System guide](docs/design-system.md) before creating, changing, or reviewing any UI in this repository. This includes pages, layouts, shared components, and loading, empty, error, and interaction states.

- Reuse the documented semantic tokens, typography, layout patterns, and components in `src/components/ui/`. Avoid hardcoded visual values and one-off variants.
- When a new pattern is needed, extend the shared system and update the guide and the development preview at `/design-system` in the same change. Document any necessary exceptions in the guide.
- After UI changes, run `npm run test:design` and verify the affected screens on mobile and desktop in both Portuguese and English.
