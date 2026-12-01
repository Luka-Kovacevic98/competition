# Design

## Context

The label is an in-flow element above the avatar, while the crown is absolutely positioned 22 px above it, so they overlap and the labelled pod is pushed down.

## Goals / Non-Goals

**Goals:** a visible label, aligned avatars.
**Non-Goals:** no change to the podium data or order.

## Decisions

- Put the label inside the avatar as an absolutely positioned badge on its bottom edge. *Alternative:* raise the label above the crown; rejected because it would still push the pod down and crowd the top.
- Give all avatars the same bottom margin (18 px) so the overhanging badge does not touch the name and no pod is pushed down.

## Risks / Trade-offs

- [Badge may cover the avatar border on small screens] → Checked at Mobile width.
