# Steam card compact

Home Assistant dashboard card that shows what your Steam friends are playing.

[![GitHub Release][releases-shield]][releases] [![GitHub Release Date][release-date-shield]][releases] [![Downloads][downloads-shield]][releases] [![Marketplace][marketplace-shield]][marketplace] [![License][license-shield]](LICENSE)

<p>
<img src="https://raw.githubusercontent.com/jesmak/steam-card-compact/main/docs/images/list-light.png#gh-light-mode-only" width="400" alt="A list of six players grouped by their state. Two are in a game, one for an hour and twenty minutes and one for twelve minutes, with the games' pictures behind them. Then one is online, one snoozing and two offline, with the time they were last seen.">
<img src="https://raw.githubusercontent.com/jesmak/steam-card-compact/main/docs/images/list-dark.png#gh-dark-mode-only" width="400" alt="A list of six players grouped by their state. Two are in a game, one for an hour and twenty minutes and one for twelve minutes, with the games' pictures behind them. Then one is online, one snoozing and two offline, with the time they were last seen.">
<img src="https://raw.githubusercontent.com/jesmak/steam-card-compact/main/docs/images/player-light.png#gh-light-mode-only" width="400" alt="One player's own card with their avatar and level, in a game for an hour and twenty minutes. The game's name is below, and the game's wide picture and logo are behind them.">
<img src="https://raw.githubusercontent.com/jesmak/steam-card-compact/main/docs/images/player-dark.png#gh-dark-mode-only" width="400" alt="One player's own card with their avatar and level, in a game for an hour and twenty minutes. The game's name is below, and the game's wide picture and logo are behind them.">
</p>

## What is it?

A card for Home Assistant's own [Steam integration](https://www.home-assistant.io/integrations/steam_online/), which
creates a sensor for each Steam friend you follow. It shows who is in a game and for how long, who is online, and how
long ago the others were last seen.

The list puts two players to a row to save room, in groups by what they are doing, with those in a game first. Each
group folds away by its name. One player can also have a card of their own, with their game's picture and logo behind
them, and either can be a single line. Clicking a game opens it in the Steam store.

## Installation

### With the Marketplace

1. Open Settings › Marketplace and search for Steam card compact
2. Open it and choose Install
3. Refresh your browser

### Manual

1. Take `dist/steam-card-compact.js` from the source code of the [latest release][releases] and copy it to the
   `config/www` folder of your Home Assistant installation
2. In Home Assistant settings, open dashboards, click the three dots at the top right and open resources
3. Add a new resource with the path `/local/steam-card-compact.js` and type JavaScript
4. Refresh your browser

## Options

The card has a visual editor. Add it from the card picker, and it offers every Steam player there is. The editor shows
the options of the layout chosen. The options can also be written by hand, and those in
[Options set in YAML only](#options-set-in-yaml-only) only by hand.

| Name                | Type           | Description                                                                                                                                                                                                                                         | Default                   |
| ------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `type`              | string         | **Required.** `custom:steam-card-compact`                                                                                                                                                                                                           |                           |
| `entity`            | string or list | The player's sensor, or a list of them. Needed unless `auto_populate` is on                                                                                                                                                                         |                           |
| `auto_populate`     | boolean        | Show every Steam player there is instead of naming them                                                                                                                                                                                             | `false`                   |
| `layout`            | string         | `list`, `player` for one player's own card, `line` for either as a single line ([Layouts](#layouts)), or `auto`, which draws one player's own card when one is named as a string and the list otherwise                                             | `auto`                    |
| `title`             | string         | The list's title. A space leaves it out, and with `icon: ""` too the list has no header, its pills included                                                                                                                                         | Steam friends, translated |
| `icon`              | string         | The icon before the list's title and at the start of the list's line. `""` is no icon                                                                                                                                                               | `mdi:steam`               |
| `icon_color`        | boolean        | Colours the icon green while someone is in a game and blue while someone is online                                                                                                                                                                  | `true`                    |
| `folded_groups`     | list           | The groups that start folded, by their states, which are `ingame`, `online`, `busy`, `looking_to_play`, `looking_to_trade`, `away`, `snooze`, `offline` and `unavailable`. A tap on a group's name opens or folds it until the page is loaded again | none                      |
| `hide_offline`      | boolean        | Leaves the offline players out of the list                                                                                                                                                                                                          | `false`                   |
| `pills`             | boolean        | Pills in the list's header and on the list's line that count the players in the states of `pill_states`                                                                                                                                             | `true`                    |
| `pill_states`       | list           | The states the pills count, by the names `folded_groups` takes, and `others` for the players in none of them                                                                                                                                        | `ingame`, `online`        |
| `avatar_states`     | list           | The states whose players the list's line shows as avatars, those in a game first. An empty list shows none                                                                                                                                          | `ingame`                  |
| `list_rows`         | number         | The list's greatest height in rows of a sections view, 1 or more, while the card's height follows its content ([Sizes](#sizes)). A longer list scrolls                                                                                              | `8`                       |
| `game_background`   | boolean        | Draw the game's picture behind a player in a game, and the Steam logo behind one who isn't on their own card                                                                                                                                        | `true`                    |
| `name_overrides`    | list           | Names to show instead of the players' own, each an `entity` and the `name` to show for it                                                                                                                                                           | none                      |
| `tap`               | string         | What a tap on a player does, `more_info` to open their sensor or `profile` to open their page on Steam ([Taps](#taps))                                                                                                                              | `more_info`               |
| `tap_action`        | object         | What a tap does on a card of one player, as for Home Assistant's own cards                                                                                                                                                                          | `action: more-info`       |
| `hold_action`       | object         | What a hold does on a card of one player                                                                                                                                                                                                            | none                      |
| `double_tap_action` | object         | What a double tap does on a card of one player                                                                                                                                                                                                      | none                      |

### Taps

A tap on a player opens their sensor's details, or with `tap: profile` their page on Steam. A player whose page Home
Assistant doesn't know opens the details.

A card of one player in `entity` also has `tap_action`, `hold_action` and `double_tap_action`, Home Assistant's own
[actions](https://www.home-assistant.io/dashboards/actions/), while `tap` isn't `profile`. In the visual editor such a
card has a switch for opening the Steam page, and the actions show while it is off. A card with several players, or with
`auto_populate`, doesn't read the actions, and saving it in the visual editor removes them.

The list's line has no player to tap, and a tap there shows who plays what.

### Options set in YAML only

These hold the list to a height where a sections view's layout tab can't, such as in a masonry or panel view or a
stack. One player's own card and the lines keep their own heights and leave them out.

| Name             | Type    | Description                                                                                                                                                                                    | Default |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `rows`           | number  | Holds the card to this many rows of a sections view, 3 or more, where there is no layout tab to do it, such as a masonry or panel view or a stack. Rows set in the layout tab are used instead |         |
| `height`         | number  | Holds the card to this many pixels instead, 184 or more, for a dashboard fitted by the pixel. `rows` is used instead when both are set                                                         |         |
| `hide_scrollbar` | boolean | Hides the list's scrollbar. The list still fades at the edge where it runs on                                                                                                                  | `false` |

## What it shows

Each player has their avatar, ringed in the colour of what they are doing. It is green in a game, blue online, red
busy, yellow away, dark blue snoozing, purple looking to play or trade and grey offline. Their Steam level sits in the corner of
the avatar.

- **In a game:** the game's icon and name, how long they have been playing it, and the game's picture behind them. The
  time is counted from when Home Assistant saw the game start, so after a restart of Home Assistant it starts again
  from zero.
- **Online, away and the rest:** the state, on one player's own card. In the list the group says it.
- **Offline:** greyed out, with the time they were last seen.

### Layouts

- **The list** has a header with its title and its pills, each with a state's icon, its count and its name in the
  state's colour. Under it each state is a group of its own, with its name and count. A tap on the name folds the group to
  a row of the avatars of its first five players, and another opens it. Which groups start folded is up to `folded_groups`.
- **One player's own card** has the game's wide picture behind them, darkened under the text, and the game's logo at the
  right. A game without such a picture gets its smaller picture, dimmed. When a player is in no game, the Steam logo
  stands in, the whole word where it clears the player's name and state and the mark alone where it doesn't.
- **A player's line** has their avatar and name, and at its end the game and how long it has been played, or the
  state, or when they were last seen.
- **The list's line** has its title and, at its end, its pills and the avatars of the players in `avatar_states`,
  those in a game first, each framed in the colour of their state. A player in a game has a narrow strip of the game's
  picture behind their avatar. Hovering or tapping the avatars shows each player's game and how long it has been
  played, or what they are doing.

<img src="https://raw.githubusercontent.com/jesmak/steam-card-compact/main/docs/images/player-line-light.png#gh-light-mode-only" width="510" alt="A player's line: the avatar framed in green, the name NordicNomad, and at its end the game Hollow Pines with its icon and 1 h 20 min, over a darkened strip of the game's picture">
<img src="https://raw.githubusercontent.com/jesmak/steam-card-compact/main/docs/images/player-line-dark.png#gh-dark-mode-only" width="510" alt="A player's line: the avatar framed in green, the name NordicNomad, and at its end the game Hollow Pines with its icon and 1 h 20 min, over a darkened strip of the game's picture">

<img src="https://raw.githubusercontent.com/jesmak/steam-card-compact/main/docs/images/list-line-light.png#gh-light-mode-only" width="510" alt="The list's line: the title Steam friends, pills for 2 in a game, 1 online and 3 others, and the avatars of the three players in a game or online, those in a game with a strip of their game's picture behind them">
<img src="https://raw.githubusercontent.com/jesmak/steam-card-compact/main/docs/images/list-line-dark.png#gh-dark-mode-only" width="510" alt="The list's line: the title Steam friends, pills for 2 in a game, 1 online and 3 others, and the avatars of the three players in a game or online, those in a game with a strip of their game's picture behind them">

Where the header or the line is short of room, the pills that count nobody go first, then the pills' names, leaving
their icons and counts. On the line the last avatars then give way to a count, and only after that is the title cut
short.

Every text keeps to one line, cut short with an ellipsis where it is longer, with the whole of it in a tooltip. A game's
play time goes before its name is cut short.

## Sizes

In a sections view the card is the section's full width by default, and can be made as narrow as half the section.
One player's own card is a row and a half tall, so two of them fill three rows, and either line is one row. Their
heights never change. Below 360 px one player's own card leaves the game's logo out.

Left to itself, the list is as tall as its players, up to `list_rows` rows of a sections view, eight by default, and
scrolls past that. The card ends on a whole row, and the room that leaves goes to a list that scrolls or under it.
Held to rows, by the layout tab of a sections view or by `rows` where there is none, the card is that tall whatever it
lists, and the list scrolls in the room it has. `height` holds it in pixels instead. It can be held to 3 rows at the
least.

## Examples

Every player there is:

```yaml
type: custom:steam-card-compact
auto_populate: true
```

A few players under names of your own, with a title:

```yaml
type: custom:steam-card-compact
title: Steam buddies
entity:
  - sensor.steam_matti
  - sensor.steam_liisa
name_overrides:
  - entity: sensor.steam_matti
    name: Matti
```

The offline players folded away, with an icon instead of a title:

```yaml
type: custom:steam-card-compact
auto_populate: true
title: " "
icon: mdi:controller
folded_groups:
  - offline
```

Everyone on one line:

```yaml
type: custom:steam-card-compact
auto_populate: true
layout: line
```

Everyone on one line with the faces of those in a game or online, and a pill for the rest:

```yaml
type: custom:steam-card-compact
auto_populate: true
layout: line
pill_states:
  - ingame
  - online
  - others
avatar_states:
  - ingame
  - online
```

One player's own card, opening Steam's page for them on a tap:

```yaml
type: custom:steam-card-compact
entity: sensor.steam_matti
tap: profile
```

## Upgrading from earlier versions

### From 2.x

A list with `height_mode`, `max_height`, `row_step` or `scroll_indicator` shows an error that names them until they are
removed. So does one player's own card, which never used them.

- **`height_mode: max` with `max_height`** becomes `list_rows`, the list's greatest height in rows of 64 pixels. The
  card still follows its content.
- **`height_mode: fixed` with `height`** keeps its `height`, from 184 pixels up, once `height_mode` is removed. Rows in
  the layout tab of a sections view, or `rows` elsewhere, do the same in whole rows, where a row is 64 pixels less the
  last one's 8. A `height` alone was already `fixed`, and carries over as it is.
- **`row_step`** has nothing in its place. The list ends on whole rows, and one player's own card is always a row and a
  half.
- **`scroll_indicator: fade`** becomes `hide_scrollbar: true`. The other two values have nothing in their place, as the
  list now always fades its edge and shows its scrollbar.

The list's groups are panels that fold. The header and the list's line count players in the pills of `pill_states`
instead of a text. Every text keeps to one line rather than wrapping.

The list has an icon before its title, in the colour of what the players are doing. `icon: ""` leaves it out, and
`icon_color: false` only its colour. A list without a title and an icon has no header at all.

A card of several players no longer reads `tap_action`, `hold_action` and `double_tap_action`. A tap opens the player's
details, or with `tap: profile` their page on Steam. A card of one player keeps the three actions.

The card is at most 12 columns wide, one section.

## Data

Everything comes from Home Assistant's Steam integration. For each player it creates a device with a sensor for their
state, and sensors for the game they are playing, their level and when they were last online, and pictures of the game.
The card finds them through the player's device, so it needs nothing but the player's own sensor.

On a Home Assistant from before those sensors and pictures, the card reads the same values from the player's sensor's
attributes. Home Assistant has deprecated those attributes and may remove them in 2027.2, and the card reads them only
when the player's device has no such sensors.

The game's pictures and icon come from Steam through Home Assistant.

## Translating

The card's texts are in `src/localize/languages/`, one JSON file per language, named by its language code, such as
`en.json` and `fi.json`. To add a language, copy `en.json` to the new language's code, such as `sv.json`, and translate
the values. A file may name a region, such as `pt-br.json`. It is used for `pt-BR`, falling back to a file for the
language alone (`pt.json`), and then to English. Nothing else needs changing. The card finds the file by itself and uses
it when Home Assistant is set to that language. A text left out falls back to English.

## Development

Requires Node 22.13 or newer.

```
npm install
npm run check
```

`npm run check` typechecks, lints, checks formatting, runs the tests and builds `dist/steam-card-compact.js`, which is
the file the Marketplace installs and is committed to the repository.

| Path                        | What it contains                                                         |
| --------------------------- | ------------------------------------------------------------------------ |
| `src/steam-card-compact.ts` | The card itself and its layouts                                          |
| `src/friends.ts`            | Finding the players, reading them from their devices, grouping and times |
| `src/actions.ts`            | Telling a tap from a hold or a double tap                                |
| `src/editor.ts`             | The visual editor                                                        |
| `src/logo.ts`               | The Steam logo drawn behind a player in no game                          |
| `src/localize/languages/`   | The card's texts, one JSON file per language                             |
| `docs/screenshots.json`     | The made-up players the README's screenshots are taken from              |
| `docs/screenshots/`         | Their made-up avatars and games                                          |
| `tests/`                    | Tests, run with vitest                                                   |

## Contributing

Pull requests are welcome. Open them against the `dev` branch, where the work for the next release is collected.
`main` holds the latest release and moves only when a new one is made, so this README always describes the released
version.

## Support

Hey dude! Help me out for a couple of :beers: or a :coffee:!

<a href="https://www.buymeacoffee.com/jesmak"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-black.png" height="40" alt="Buy me a coffee"></a>

## Thanks

To [@Kibibit](https://github.com/Kibibit) for [kb-steam-card](https://github.com/Kibibit/kb-steam-card), the
inspiration for this card.

## License

MIT, see [LICENSE](LICENSE).

[releases-shield]: https://img.shields.io/github/release/jesmak/steam-card-compact.svg?style=for-the-badge
[release-date-shield]: https://img.shields.io/github/release-date/jesmak/steam-card-compact?style=for-the-badge
[releases]: https://github.com/jesmak/steam-card-compact/releases
[downloads-shield]: https://img.shields.io/github/downloads/jesmak/steam-card-compact/total.svg?style=for-the-badge
[marketplace-shield]: https://img.shields.io/badge/Marketplace-Default-green.svg?style=for-the-badge
[marketplace]: https://my.home-assistant.io/redirect/marketplace_repository/?owner=jesmak&repository=steam-card-compact&category=plugin
[license-shield]: https://img.shields.io/github/license/jesmak/steam-card-compact.svg?style=for-the-badge
