# Proposal

## Why

On the Store contest tab, when the selected store is the top store, the "Your store" label above its podium avatar sits behind the crown and is hard to see. It also pushes that store's avatar lower than the other two.

## What Changes

- Move the "Your store" label to a badge on the bottom edge of the podium avatar, so it never overlaps the crown and all three avatars stay aligned.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `store-contest-overview`: adds a requirement that the "Your store" label stays fully visible.

## Impact

- Only `docs/mockups/scoreboard-concepts.html` (podium CSS and markup).
