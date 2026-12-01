## ADDED Requirements

### Requirement: Your store label stays visible
The podium SHALL show the "Your store" label without it overlapping the crown or any other element, and SHALL NOT move any podium avatar or text when the label is shown.

#### Scenario: Current store is Place 1
- **WHEN** Assen - 1006 is selected in Sprint 1 and is Place 1
- **THEN** the crown is above the avatar, the "Your store" label is fully visible on the avatar's bottom edge, and the crown and label do not overlap

#### Scenario: Current store is not on the podium side
- **WHEN** a store that is not Place 1 is selected
- **THEN** its podium shows the label on the avatar's bottom edge, and the avatars sit at the same positions as when no store is labelled
