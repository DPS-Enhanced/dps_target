# dps_target

The DPS target eye, for FiveM for GTAV Enhanced. It is built on
[ox_target](https://github.com/overextended/ox_target) by Overextended, release 1.18.1, with a
small, quiet look.

## It answers to the name ox_target

Every script asks for this resource by the name `ox_target`:

```lua
exports.ox_target:addBoxZone({ ... })
```

`dps_target` answers to that name, and to the older `qtarget` and `qb-target`. **No script
needs a change.**

A script written for `qb-target` works as it is:

```lua
exports['qb-target']:AddTargetModel(models, { options = { ... }, distance = 2.5 })
```

The `qb-target` calls it answers: `AddBoxZone`, `AddPolyZone`, `AddCircleZone`, `RemoveZone`,
`AddTargetBone`, `RemoveTargetBone`, `AddTargetEntity`, `RemoveTargetEntity`, `AddTargetModel`,
`RemoveTargetModel`, `AddGlobalPed`, `AddGlobalVehicle`, `AddGlobalObject`, `AddGlobalPlayer`
and their `Remove` forms, `AllowTargeting` and `IsTargetActive`. **Do not also run a resource
that is really called `qb-target`.**

**Do not also run a resource that is really called `ox_target`.** Take that folder out of your
resources, put `dps_target` in, and write `ensure dps_target` where `ensure ox_target` was.

It needs [dps_lib](https://github.com/DPS-Enhanced/dps_lib), which answers to `ox_lib`.

## What it is

Hold **Left Alt**. A small dot appears in the middle of the screen. Point it at something you
can use, such as a car, a door or a shop clerk, and the things you can do appear beside it.

Most target menus are loud: a big eye, glowing boxes, pictures. This one stays out of the way.
The game is the star.

## The look

- **A plain dot.** It lights up cream with an orange ring when there is something to use.
- **The choices are a small stack of cards** beside the dot: dark haze, slanted capitals, a thin
  orange edge. Words only. An icon a script sends is not drawn.
- **A vehicle's name** sits over the cards as one short line.
- **The card the mouse is on lights up cream.** That is the one that will be used.
- **A tag** at the end of a card is a cost or a state, such as `$42`. A script adds it with
  `tag = '$42'` on the option.
- Nothing is loaded from the internet.

The pictures are from the page in a browser, not the game.

| Nothing to use | Something to use | The mouse on a choice |
|---|---|---|
| ![The plain dot](docs/eye-dot.png) | ![The dot lit, with three choices](docs/eye-options.png) | ![A choice in focus, with a tag](docs/eye-hover.png) |

It is part of the
[DPS look](https://github.com/DPS-Enhanced/dps-enhanced/blob/main/docs/design-language.md).
Prompts that sit still are pills. The target sits over whatever you are looking at, so it carries
the least.

## What is changed, and what is not

**The four page files are changed** for the look: `web/index.html`, `web/style.css`,
`web/js/main.js` and `web/js/createOptions.js`.

**Three other files are changed** so it can carry its own name and answer to the others:

- `fxmanifest.lua`: the name, `provide 'ox_target'` and `provide 'qb-target'`.
- `client/compat/qtarget.lua`: the `qtarget` calls are also answered under the name
  `qb-target`, with the few calls only `qb-target` has added at the end. A `gang` on an option
  is read the same way as a `job`.
- `client/api.lua`: each function is also offered under the name `ox_target`. The server's
  `provide` covers starting a resource and finding its files, but not one resource calling
  another's function, so this file does that part. ox_target already did the same thing for
  the name `qtarget`.

**One more file is changed.** In `server/main.lua` the check that asked GitHub at every start
whether a newer ox_target is out is taken out (DPS 1.0.1). This build is updated from its own
repository.

**Every other Lua file is exactly as Overextended wrote it,** from release 1.18.1. So every
script that adds a target option works with no change.

The manifest's `version` stays at 1.18.1, because other scripts read it to check ox_target is
new enough. The DPS build's own number is `dps_version`.

## One safety fix

In stock ox_target an option's label is put on the page as markup. A label can carry a player's
name, so a crafted name could put markup on another player's screen.

Here a label is always written as plain text. An icon and an icon colour a script sends are
not drawn at all.

A script that used markup inside a label, for example for bold text, will show it as plain
characters.

## Colours

The colours are set in this resource's own `web/style.css`. They are the same values as the
DPS look's. Nothing is read from another resource's sheet.

To change the look, edit `web/style.css`. The colours are at the top.

## Requirements

- [ox_lib](https://github.com/overextended/ox_lib), release 3.30.0 or newer.
  [dps_lib](https://github.com/DPS-Enhanced/dps_lib) answers to that name.

The folder is named `dps_target`. It answers to the name `ox_target`, so every script that
depends on it still starts. Do not run it beside another ox_target.

## Settings

These are ox_target's own settings, unchanged. They go in `server.cfg`.

| Setting | Default | What it does |
|---|---|---|
| `setr ox_target:defaultHotkey` | `LMENU` (Left Alt) | The key that brings the dot up |
| `setr ox_target:toggleHotkey` | `0` | `1` makes the key a switch, so it does not have to be held |
| `setr ox_target:leftClick` | `1` | The mouse button that brings up the pointer to pick a choice: `1` is left, `0` is right |
| `setr ox_target:drawSprite` | `24` | How many zone marks are drawn at most. `0` draws none. |
| `setr ox_target:defaults` | `1` | `0` turns off the built-in vehicle door options |
| `setr ox_target:debug` | `0` | `1` adds ox_target's test options and outlines what is looked at |

## Install

It comes with the pack. Put the folder in your resources as `dps_target` and `ensure dps_target`.
There is nothing to build.

## What is planned

- Number keys to pick an option, so the mouse does not have to travel.
- A title for things other than vehicles. Today only a vehicle shows its name.
- A dim line that says why, when something cannot be used. Today a locked car shows no menu at
  all and gives no reason.
- Bringing it up to the newest ox_target release.

## Known limits

- **The look is proven in game.** It was used at a shop and on vehicles on the DPS test server.
- A locked vehicle shows no options. That is how stock ox_target behaves.
- It is on release 1.18.1. The newest is later.

## Credit and licence

ox_target is by [Overextended](https://github.com/overextended). This build keeps its licence,
GPL-3.0. See `LICENSE`.

The font is Barlow Condensed, under the SIL Open Font License. Its licence is in
`web/fonts/BarlowCondensed-OFL.txt`.
