# Drifter Sidebar

## Overview

The game "Drifter" is a solo tabletop game, where the player is a drifter in the Wild West,
wandering the countryside in search of his fortune. "Star Drifter" is the science-fiction version,
and "Adventurer" is the fantasy version. All three have fundamentally the same gameplay. Most of the
action in the game is determined by the player consulting tables in the game's rulebook. or a
handful of tables on a separate sheet.

When I play these games, I usually put the PDF of the reference sheet on one side of my monitor, and
the PDF of the rulebook on the other side, and manage the map and other stat sheets on my desk. The
two PDFs fit nicely on a wide-screen monitor.

For the most part, I can easily keep track of the game state plastic counters on the stat sheet.
However, there is a list of "points of interest" that changes over the course of the game, as well
as a list of equipement in the player's possession. Keeping track of those is pretty simple, except
that it requires a lot erasing and re-writing the same section of the stat sheet. Having a digital
notepad to keep track of this would be convenient. But, taking up that space on the screen steals
space from the PDFs.

I want to build a tool that can provide this notepad, and the contents of the reference sheet, in
the space where the reference sheet currently goes.

## Reference tables

There are several tables on the reference sheet:

The Event Table is the largest of the tables, this table lets the player generate a random event by
cross-referencing a dice roll against the player's current status ("bounty suit" in Drifter,
"notoriety" in Star Drifter, and "aura shield" in Adventurer). Instead of actually displaying this
table, I want to replace it with code which does the roll and cross-reference.

The other tables (combat, skill, and treasure) also cross-reference a dice roll with a status icon,
but the status doesn't correlate to a single game state, so showing the whole table just as a
refernce, is sufficient.

## App Layout

The app should have four sections, stacked vertically:

- Event Generator
- Tables
- Points of Interest
- Weapons
- Equipment

### Event Generator

The Event Generator has three parts:

- A control for setting the player's current status (bounty, notoriety, aura)
- A button for triggering the "roll an event" action
- A space to diplay the event, which looks like "E001"

### Tables

This is the simplest part. It just needs a tab for each of the tables (3-4, depending on the game).

### Points of Interest

The section title is variant-specific: "Points of Interest" for Drifter and Adventurer, "Sectors of
Interest" for Star Drifter.

There are five slots. Each one has:

- Name (free text)
- Hex number (formatted like "02-34")
- Event number (just like the results of the Event Generator)

Each entry should also have a "clear" button to remove a point of interest, once it is resolved.

### Weapons

Each weapon slot has a name (free text) and a symbol, chosen from a row of radio-style buttons.
Slots that start out blank start with no symbol selected; the clear button returns them to that
state. The slot count, symbols, and starting values depend on the variant. The clear button resets a
slot to its starting values.

- Drifter → "Weapons": four slots, each with a suit (✕ ♣ ♦ ♥ ♠). Slot 1 starts as Fists (✕), slot 2
  as Pistol (♦).
- Star Drifter → "Weapons": three slots, each with a star (the Notoriety symbols). Slot 1 starts as
  Ray Gun (three-pointed star).
- Adventurer → "Weapon & Armor": one weapon slot with a shield symbol, plus an armor slot with a
  name and an event number.

### Equipment

Each row tracks one kind of item the player has:

- Name (free text)
- Quantity, shown as a spinner between the name and event fields only while it is above 1. Typing a
  name ending in `xN` (e.g. "Apple x3") sets the quantity when the name is committed (blur or
  Enter); the suffix is removed from the name. A name that just ends in a number ("Mk 2") is left
  alone.
- Event number (just like the results of the Event Generator)
- A remove button, which removes the item entirely regardless of quantity.

How many items the player can carry depends on the variant:

- Drifter and Star Drifter have no limit. The list starts with one blank row, and there is always
  one blank row after the last item. Removing an item removes its row.
- Adventurer allows five items in total, counting quantities. The list shows one blank row per free
  slot, so it starts with five, and an item with quantity 3 leaves room for two more. The spinner's
  "+" is disabled once the total reaches five, and an `xN` entry that would exceed the limit is
  reduced to fit (with a brief highlight).

Items always fill from the top; removing one moves the rest up. The section title is
variant-specific:

- Drifter → Equipment
- Star Drifter → Auxiliary
- Adventurer → Items

## Tech stack

This will be implemented as a Typescript app, using Vue.js for the UI framework.

It's a browser-only app, with no need for a back end. Persisting the points of interest across
sessions is necessary, but keeping it in local storage is plenty.

The package manager will be `pnpm`.

## Multiple games

There only needs to be one game running at a time. However, the app needs to be able to manage any
of the three Drifter variants. In each variant:

- The event generator UI needs to include the correct status icons and values. Each variant also has
  its own table for generating events.
- The table section will have a different set (and possibly different number) of tables
- The points of interest section stays the same for all variants.

The user must be able to choose their variant. Doing so is the first step in starting a new game, so
the app should erase any persisted data and start from scratch.
