# lucide-extended-react

## 0.19.0

### Minor Changes

- 6c8cb26: Add 13 filled and 7 duotone icons, from Lucide 1.95.0 to 1.96.0:

  - Lucide 1.95.0: `laptop-minimal-x`, `parallelogram`, and filled only: `laptop-minimal-off`, `leather-off`, `search-plus`
  - Lucide 1.96.0: `calendar-day-first`, `calendar-day-last`, `calendar-dot`, `car-plug`, `user-clock`, and filled only: `badge-off`, `car-zap`, `tag-cog`

  Redraw duotone `mail-search` to match Lucide 1.96.0: the magnifier's circle was drawn twice, so its edge looked heavier than the other strokes. Its name hasn't changed.

## 0.18.0

### Minor Changes

- 57bff2c: Redraw 84 filled and 64 duotone icons to match Lucide's current designs, and add 2 filled and 2 duotone icons to complete their pairs: filled `clipboard-copy` and `clipboard-paste`, and duotone `bug-x` and `file-question-mark`. Every redrawn icon keeps its name, so icons already in use will look different.

  Lucide redrew these icons after we first drew them:

  - From Lucide 1.48.0: `map-pinned`
  - From Lucide 1.50.0: `nut`, and filled only: `nut-off`
  - From Lucide 1.53.0: `pen-tool`, `salad`, `tool-case`
  - From Lucide 1.58.0: `barrel`, `eighth-note`, `eighth-notes`, `sixteenth-notes`
  - From Lucide 1.59.0: `chess-queen`
  - From Lucide 1.64.0: `circle-letter-p`, `square-letter-p`
  - From Lucide 1.66.0: filled only: `circle-letter-p-off`, `square-letter-p-off`
  - From Lucide 1.67.0: `chef-hat`, `circle-letter-j`, `square-letter-j`
  - From Lucide 1.71.0: filled only: `square-arrow-right-enter`, `square-arrow-right-exit`
  - From Lucide 1.72.0: `route`, and filled only: `battery-exclamation-point`
  - From Lucide 1.75.0: `spray-can`
  - From Lucide 1.77.0: `calendar-clock`, `clipboard-clock`, `file-clock`, `folder-clock`, `mail-clock`
  - From Lucide 1.80.0: `message-circle-reply`, `message-square-reply`
  - From Lucide 1.81.0: `monitor-smartphone`, `rectangle-horizontal`, `rectangle-vertical`, `smartphone`, `smartphone-charging`, `smartphone-user-round`, `square-sigma`, `tablet-smartphone`
  - From Lucide 1.82.0: `archive-arrow-up`, `calendar-arrow-down`, `calendar-arrow-up`, `file-input`, `file-output`, `hard-drive-download`, `hard-drive-upload`, filled only: `archive-arrow-down`, `cloud-download`, `cloud-upload`, `folder-input`, `folder-output`, `sunrise`, `sunset`, and duotone only: `clipboard-copy`, `clipboard-paste`
  - From Lucide 1.83.0: `list-clock`, `party-popper`
  - From Lucide 1.85.0: `app-window`, `person-cycling`, and filled only: `app-window-minus`
  - From Lucide 1.87.0: `bug-play`, `mouse-pointer`, `mouse-pointer-2`, `navigation`, `navigation-vertical`, `send`, `send-horizontal`, and filled only: `mouse-pointer-2-off`, `navigation-off`, `navigation-vertical-off`

  Smaller adjustments to follow Lucide: `badge-question-mark`, `card-sim`, `circle-question-mark`, `mail-question-mark`, `message-circle-question-mark`, `package-question-mark`, `shield-question-mark`, `smartphone-nfc`, `vibrate`, filled only: `file-question-mark`, `vibrate-off`, and duotone only: `drama`.

  Restyled without a Lucide change: `bug` and `bug-stop`, and filled only: `bug-off`, `bug-x`, `shield-house`, `user-round-star`.

## 0.17.0

### Minor Changes

- 91dbd9d: Add 15 filled and 11 duotone icons, from Lucide 1.92.0 to 1.94.0:

  - Lucide 1.92.0: `circles-small`, `duck`, `folder-box`, `hammer-ball-peen`, `table-dictionary`, `trowel`, `user-question-mark`, `user-round-question-mark`, `wardrobe`, and filled only: `circle-dollar-sign-off`, `circle-small-off`, `clock-x`, `shield-arrow-right-enter`
  - Lucide 1.93.0: `leather`
  - Lucide 1.94.0: `egg-crack`

  `icons.json` takes its tags, categories and use cases from Lucide 1.94.0. Lucide didn't rename or redraw any icon between 1.91.0 and 1.94.0.

## 0.16.0

### Minor Changes

- 0a501ab: Add 6 filled and 5 duotone icons, from Lucide 1.88.0 to 1.91.0:

  - Lucide 1.88.0: `calendar-rss`, `camcorder`, `image-exclamation-point`, and filled only: `camcorder-off`
  - Lucide 1.91.0: `house-crack-ground`, `volcano`

  Redraw `mountain` and `mountain-snow` (filled and duotone) to match Lucide's new design from 1.90.0: rounded peaks, and a zigzag snow line on `mountain-snow`. Their names haven't changed, so icons already in use will look different.

  `icons.json` takes its tags, categories and use cases from Lucide 1.91.0. Lucide didn't rename any icon between 1.87.0 and 1.91.0.

## 0.15.0

### Minor Changes

- 08b658e: Add 22 filled and 19 duotone icons, from Lucide 1.84.0 to 1.87.0:

  - Lucide 1.84.0: `baseball`, `basketball`, `beach-ball`, `bowling`, `football`, `football-helmet`, `golf-ball`, `ice-skate`, `shuttlecock`, `table-tennis`, `tennis-ball`
  - Lucide 1.85.0: `circle-list`, `display-port`, `square-list`, and filled only: `app-window-mac-x`, `app-window-x`
  - Lucide 1.87.0: `bug-stop`, `hands-folded`, `house-plus-center`, `rectangle-vertical-arrow-down`, `user-round-stethoscope`, and filled only: `bug-x`

- 162ccb9: Follow Lucide 1.87.0. Three icons take the names Lucide gave them, and two duplicates are merged, as Lucide merged them. The old names still work as deprecated aliases:

  - `Bike…` → `PersonCyclingFilled` / `PersonCyclingDuotone` (renamed in Lucide 1.85.0)
  - `Navigation2…` → `NavigationVerticalFilled` / `NavigationVerticalDuotone` (Lucide 1.87.0)
  - `Navigation2OffFilled` → `NavigationVerticalOffFilled` (Lucide 1.87.0)
  - `SquareSplitHorizontalFilled` → `SquareAxisVerticalFilled`, the same shape (merged in Lucide 1.87.0)
  - `SquareSplitVerticalFilled` → `SquareAxisHorizontalFilled`, the same shape (merged in Lucide 1.87.0)

  The old names now render the new class names, for example `applifted-icon-person-cycling-filled` instead of `applifted-icon-bike-filled`. In `lucide-extended-static`, the old `icons/*.svg` files are still there, but `sprite.svg` has no aliases, so `#bike-filled` is now `#person-cycling-filled`, and so on.

  `icons.json` takes its tags, categories and use cases from Lucide 1.87.0.

## 0.14.0

### Minor Changes

- 321608a: Add 36 filled and 28 duotone icons, from Lucide 1.78.0 to 1.83.0:

  - Lucide 1.78.0: `circle-speed-lines`, `graph-path`, `hole`, and filled only: `package-arrow-bend-up-left`
  - Lucide 1.79.0: filled only: `app-window-plus`, `square-plus-corner`
  - Lucide 1.80.0: `columns-2-plus-left`, `columns-2-plus-right`, `file-text-sparkles`, `image-sparkles`, `rectangle-horizontal-plus`, `rows-2-plus-bottom`, `rows-2-plus-top`, `screwdriver`, `trash-leaf`, and filled only: `app-window-mac-minus`, `app-window-mac-plus`, `app-window-minus`, `plane-off`, `train-high-speed`
  - Lucide 1.81.0: `bowl-chopsticks`, `elevator`, `globe-clock`, `steering-wheel`
  - Lucide 1.83.0: `balcony`, `boxing-glove`, `mail-send`, `square-text-align-bottom-center`, `square-text-align-bottom-left`, `square-text-align-bottom-right`, `square-text-align-middle-center`, `square-text-align-middle-left`, `square-text-align-middle-right`, `square-text-align-top-center`, `square-text-align-top-left`, `square-text-align-top-right`

- cf89d5f: Follow Lucide 1.83.0. `rectangle-landscape-play` takes the name Lucide gave it in 1.81.0, `rectangle-horizontal-play`. The old name still works as a deprecated alias:

  - `RectangleLandscapePlay…` → `RectangleHorizontalPlayFilled` / `RectangleHorizontalPlayDuotone`

  The old name now renders the new class name, `applifted-icon-rectangle-horizontal-play-filled` instead of `applifted-icon-rectangle-landscape-play-filled`. In `lucide-extended-static`, the old `icons/rectangle-landscape-play-*.svg` files are still there, but `sprite.svg` has no aliases, so `#rectangle-landscape-play-filled` is now `#rectangle-horizontal-play-filled`.

  `icons.json` takes its tags, categories and use cases from Lucide 1.83.0.

## 0.13.1

### Patch Changes

- 2fbc9f7: Re-export the filled and duotone icons from Figma after a clean-up of their layers: each filled icon's shapes are now flattened and unioned into a single vector. The path data changes, mostly by rounding; the icon names, API and tint opacity are unchanged.

## 0.13.0

### Minor Changes

- 0107d81: Add 27 filled and 19 duotone icons, from Lucide 1.74.0 to 1.77.0:

  - Lucide 1.74.0: `carets-from-axis-dashed-horizontal`, `carets-from-axis-dashed-vertical`, `carets-from-axis-horizontal`, `carets-from-axis-vertical`, `carets-to-axis-horizontal`, `carets-to-axis-vertical`, `cinema`, `circle-bounce`, `circle-person-arms-spread`, `doghouse`, `hand-truck`, `stroke-width`, and filled only: `bot-check`, `bot-minus`, `bot-plus`, `bot-x`, `house-arrow-left`, `house-arrow-right`, `square-axis-horizontal`, `square-axis-vertical`
  - Lucide 1.75.0: `paint-gun`, and duotone only: `jacket`
  - Lucide 1.76.0: `diagram-sankey`
  - Lucide 1.77.0: `chocolate-bar`, `folder-network`, `rectangle-landscape-play`, `user-round-clock`, and filled only: `folder-plus-corner`

- eae69dc: Follow Lucide 1.77.0. Four icons take the `-axis-` names Lucide gave them in 1.74.0. The old names, and the older `Flip…` aliases, still work as deprecated aliases:

  - `TrianglesCenterlineDashedHorizontal…` → `CaretsToAxisDashedHorizontalFilled` / `CaretsToAxisDashedHorizontalDuotone`
  - `TrianglesCenterlineDashedVertical…` → `CaretsToAxisDashedVerticalFilled` / `CaretsToAxisDashedVerticalDuotone`
  - `SquareCenterlineDashedVertical…` → `SquareAxisDashedHorizontalFilled`
  - `SquareCenterlineDashedHorizontal…` → `SquareAxisDashedVerticalFilled`

  Lucide swapped the axis in the two square names: `square-centerline-dashed-vertical` is now `square-axis-dashed-horizontal`, and the reverse. The icons themselves are unchanged.

  The old names now render the new class names, e.g. `applifted-icon-carets-to-axis-dashed-horizontal-filled` instead of `applifted-icon-triangles-centerline-dashed-horizontal-filled`. In `lucide-extended-static`, the old `icons/<slug>.svg` files are still there, but `sprite.svg` has no aliases, so `#triangles-centerline-dashed-horizontal-filled` and the other old symbol ids are now `#carets-to-axis-dashed-horizontal-filled` and so on.

  `icons.json` takes its tags, categories and use cases from Lucide 1.77.0.

## 0.12.0

### Minor Changes

- f456fd9: Add 26 filled and 3 duotone icons that were already in Lucide (1.0.0 or earlier to 1.48.0):

  - Lucide 1.0.0 or earlier, filled only: `circle-check-big`, `cloud-backup`, `cloud-check`, `cloud-cog`, `cloud-download`, `cloud-drizzle`, `cloud-fog`, `cloud-hail`, `cloud-lightning`, `cloud-rain`, `cloud-rain-wind`, `cloud-snow`, `cloud-sync`, `external-link`, `funnel-plus`, `funnel-x`, `screen-share`, `screen-share-off`, `square-arrow-right-exit`, `square-check-big`
  - Lucide 1.0.0 or earlier, duotone only: `ban`
  - Lucide 1.29.0, filled only: `layer-arrow-down`, `layer-arrow-up`, `layers-arrow-down`, `layers-arrow-up`
  - Lucide 1.45.0: `globe-code`
  - Lucide 1.48.0: `line-dot-bottom-vertical`

## 0.11.0

### Minor Changes

- 339ffe4: Follow Lucide 1.73.0. Three icons gain the deprecated aliases Lucide added for them, as exports, deep imports and `lucide-extended-static` files:

  - `grid-3-x-2` for `grid-3x2`: `Grid3X2Filled` / `Grid3X2Duotone`
  - `grid-3-x-3-off` for `grid-3x3-off`: `Grid3X3OffFilled`
  - `printer-3-d` for `printer-3d`: `Printer3DFilled` / `Printer3DDuotone`

  `icons.json` takes its tags, categories and use cases from Lucide 1.73.0.

- 339ffe4: Add 23 filled and 7 duotone icons, from Lucide 1.71.0 to 1.73.0:

  - Lucide 1.71.0: `cheese`, and filled only: `square-arrow-down-enter`, `square-arrow-down-exit`, `square-arrow-down-left-enter`, `square-arrow-down-right-enter`, `square-arrow-left-enter`, `square-arrow-left-exit`, `square-arrow-up-enter`, `square-arrow-up-exit`, `square-arrow-up-left-enter`, `square-arrow-up-right-enter`, `stroke-line-cap-butt`, `stroke-line-cap-round`, `stroke-line-cap-square`, `stroke-line-join-bevel`, `stroke-line-join-miter`, `stroke-line-join-round`
  - Lucide 1.72.0: `mound-shovel`, `route-arrow-right`, `text-pen`
  - Lucide 1.73.0: `cap`, `graph-ring`, `layout-grid-plus`

## 0.10.0

### Minor Changes

- e4c1cc9: Add 11 filled and 10 duotone icons, from Lucide 1.67.0 to 1.70.0:

  - Lucide 1.67.0: `diagram-flow-horizontal`, `diagram-flow-vertical`, `globe-ban`, `globe-plus`
  - Lucide 1.68.0: `mango`
  - Lucide 1.69.0: `package-pen`, `package-question-mark`
  - Lucide 1.70.0: `moped`, `user-exclamation-point`, `user-round-exclamation-point`, and `grid-3x3-off` (filled only)

- d4c7fe2: Follow Lucide 1.70.0. Eleven icons take the `-exclamation-point` names Lucide gave them in 1.70.0. The old names still work as deprecated aliases:

  - `BadgeAlert…` → `BadgeExclamationPointFilled` / `BadgeExclamationPointDuotone`
  - `BatteryWarning…` → `BatteryExclamationPointFilled`
  - `BookAlert…` → `BookExclamationPointFilled` / `BookExclamationPointDuotone`
  - `CircleAlert…` → `CircleExclamationPointFilled` / `CircleExclamationPointDuotone`
  - `MailWarning…` → `MailExclamationPointFilled` / `MailExclamationPointDuotone`
  - `MessageCircleWarning…` → `MessageCircleExclamationPointFilled` / `MessageCircleExclamationPointDuotone`
  - `MessageSquareWarning…` → `MessageSquareExclamationPointFilled` / `MessageSquareExclamationPointDuotone`
  - `OctagonAlert…` → `OctagonExclamationPointFilled` / `OctagonExclamationPointDuotone`
  - `SearchAlert…` → `SearchExclamationPointFilled` / `SearchExclamationPointDuotone`
  - `ShieldAlert…` → `ShieldExclamationPointFilled` / `ShieldExclamationPointDuotone`
  - `TriangleAlert…` → `TriangleExclamationPointFilled` / `TriangleExclamationPointDuotone`

  The old names now render the new class names, e.g. `applifted-icon-circle-exclamation-point-filled` instead of `applifted-icon-circle-alert-filled`. In `lucide-extended-static`, the old `icons/<slug>.svg` files are still there, but `sprite.svg` has no aliases, so `#circle-alert-filled` and the other old symbol ids are now `#circle-exclamation-point-filled` and so on.

  `icons.json` takes its tags, categories and use cases from Lucide 1.70.0.

### Patch Changes

- f8f2c2e: Redraw `ArchiveFilled`.

## 0.9.0

### Minor Changes

- 5da66f6: add 81 filled icons and 79 duotone icons
- 851d7fa: Follow Lucide 1.66.0. Seven icons take the names Lucide gave them in 1.63.0 and 1.64.0. The old names still work as deprecated aliases:

  - `ArchiveRestore…` → `ArchiveArrowUpFilled` / `ArchiveArrowUpDuotone`
  - `CircleParking…` → `CircleLetterPFilled` / `CircleLetterPDuotone`
  - `CircleParkingOff…` → `CircleLetterPOffFilled`
  - `Copyright…` → `CircleLetterCFilled` / `CircleLetterCDuotone`
  - `SquareM…` → `SquareLetterMFilled` / `SquareLetterMDuotone`
  - `SquareParking…` → `SquareLetterPFilled` / `SquareLetterPDuotone`
  - `SquareParkingOff…` → `SquareLetterPOffFilled`

  The old names now render the new class names, e.g. `applifted-icon-circle-letter-c-filled` instead of `applifted-icon-copyright-filled`. In `lucide-extended-static`, the old `icons/<slug>.svg` files are still there, but `sprite.svg` has no aliases, so `#copyright-filled` and the other old symbol ids are now `#circle-letter-c-filled` and so on.

  Icons that Lucide has deprecated (the currency badges and receipts, such as `BadgeEuroFilled` and `ReceiptEuroDuotone`) are now marked `@deprecated` with Lucide's reason, and `icons.json` records it as `deprecated`. They still ship.

  `icons.json` takes its tags, categories and use cases from Lucide 1.66.0, with Lucide's new `$extends:` and `$group:` markers expanded, so tags match Lucide's own.

## 0.8.0

No changes in this release.

## 0.7.0

No changes in this release.

## 0.6.0

No changes in this release.

## 0.5.0

No changes in this release.

## 0.4.1

### Patch Changes

- 0936eed: Build the package from `packages/react` in a monorepo, ready for other frameworks. No change to the icons or the API.

## 0.4.0

### Minor Changes

- f4f9713: Add 23 filled and 23 duotone icons from Lucide 1.53.0 to 1.58.0
- 602b34b: Follow Lucide 1.58.0 in renaming the music icons. The old names still work as deprecated aliases:

  - `MusicFilled` / `MusicDuotone` → `EighthNotesFilled` / `EighthNotesDuotone`
  - `Music2Filled` / `Music2Duotone` → `EighthNoteFilled` / `EighthNoteDuotone`
  - `Music3Filled` / `Music3Duotone` → `HalfNoteFilled` / `HalfNoteDuotone`
  - `Music4Filled` / `Music4Duotone` → `SixteenthNotesFilled` / `SixteenthNotesDuotone`

  The old names now render the new class names, e.g. `applifted-icon-eighth-notes-filled` instead of `applifted-icon-music-filled`.

- 764c5c2: Export every Lucide alias with the `Filled` and `Duotone` suffixes, as in `lucide-react`. For example, `AlertCircleFilled` is the same component as `CircleAlertFilled`, and renders its class name, `applifted-icon-circle-alert-filled`. Aliases are marked `@deprecated` and also work as deep imports, such as `lucide-extended-react/alert-circle-filled`.
- 7d51512: Add 10 filled and 9 duotone icons from Lucide 1.60.0 and 1.61.0; now matches Lucide 1.61.0

## 0.3.0

### Minor Changes

- b7245a1: Add 14 filled and 11 duotone icons; now matches Lucide 1.52.0

## 0.2.0

### Minor Changes

- a9ff813: Ship icons.json, a searchable catalogue of every icon with Lucide's tags, categories and aliases

### Patch Changes

- a9ff813: Redraw 29 duotone icons:

  - `BookBookmarkDuotone`
  - `BookHeartDuotone`
  - `ChessPawnDuotone`
  - `CirclePlayDuotone`
  - `CircleStarDuotone`
  - `CircleStopDuotone`
  - `CircleUserDuotone`
  - `CircleUserRoundDuotone`
  - `CompassDuotone`
  - `ContactDuotone`
  - `ContactRoundDuotone`
  - `FileUserDuotone`
  - `FolderBookmarkDuotone`
  - `IdCardDuotone`
  - `IdCardLanyardDuotone`
  - `MessageCircleHeartDuotone`
  - `MessageSquareHeartDuotone`
  - `MonitorCloudDuotone`
  - `MonitorPlayDuotone`
  - `MonitorStopDuotone`
  - `ShieldUserDuotone`
  - `SquareBookmarkDuotone`
  - `SquarePlayDuotone`
  - `SquareSquareDuotone`
  - `SquareStarDuotone`
  - `SquareStopDuotone`
  - `SquareUserDuotone`
  - `SquareUserRoundDuotone`
  - `TvMinimalPlayDuotone`

## 0.1.0

### Minor Changes

- Initial release
