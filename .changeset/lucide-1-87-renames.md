---
'lucide-extended-react': minor
'lucide-extended-react-native': minor
'lucide-extended-preact': minor
'lucide-extended-vue': minor
'lucide-extended-solid': minor
'lucide-extended-svelte': minor
'lucide-extended-astro': minor
'lucide-extended-angular': minor
'lucide-extended-js': minor
'lucide-extended-static': minor
---

Follow Lucide 1.87.0. Three icons take the names Lucide gave them, and two duplicates are merged, as Lucide merged them. The old names still work as deprecated aliases:

- `Bike…` → `PersonCyclingFilled` / `PersonCyclingDuotone` (renamed in Lucide 1.85.0)
- `Navigation2…` → `NavigationVerticalFilled` / `NavigationVerticalDuotone` (Lucide 1.87.0)
- `Navigation2OffFilled` → `NavigationVerticalOffFilled` (Lucide 1.87.0)
- `SquareSplitHorizontalFilled` → `SquareAxisVerticalFilled`, the same shape (merged in Lucide 1.87.0)
- `SquareSplitVerticalFilled` → `SquareAxisHorizontalFilled`, the same shape (merged in Lucide 1.87.0)

The old names now render the new class names, for example `applifted-icon-person-cycling-filled` instead of `applifted-icon-bike-filled`. In `lucide-extended-static`, the old `icons/*.svg` files are still there, but `sprite.svg` has no aliases, so `#bike-filled` is now `#person-cycling-filled`, and so on.

`icons.json` takes its tags, categories and use cases from Lucide 1.87.0.
