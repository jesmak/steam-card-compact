import { css } from "lit";

/** The card's own styles, after the shared header, scroller and line of `look.ts`. */
export const cardStyles = css`
    /* The colour of each state, used for the ring around an avatar, its level, and the pills and disc in its colour. */
    :host {
        --steam-online: #57cbde;
        --steam-ingame: #90ba3c;
        --steam-busy: #d9544e;
        --steam-away: #d6ca1c;
        --steam-snooze: #4081e4;
        --steam-looking: #c58ade;
        --steam-offline: #8f98a0;
    }

    /* A column, so that held to a height the header stays put and the list scrolls. */
    ha-card {
        /* ha-card's own transition covers every property, so a change in the rows filled would animate. */
        transition: none;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        padding: 16px;
        overflow: hidden;
        container-type: inline-size;
    }

    ha-card.narrow {
        padding: 12px;
        --look-pad: 12px;
    }

    /* The card slides to its new height with the group that changes it. */
    ha-card.look-sliding {
        transition: min-height var(--ha-animation-duration-normal, 250ms) ease;
    }

    .ingame {
        --ring: var(--steam-ingame);
    }
    .online {
        --ring: var(--steam-online);
    }
    .busy {
        --ring: var(--steam-busy);
    }
    .away {
        --ring: var(--steam-away);
    }
    .snooze {
        --ring: var(--steam-snooze);
    }
    .looking_to_play,
    .looking_to_trade {
        --ring: var(--steam-looking);
    }
    .offline,
    .unavailable {
        --ring: var(--steam-offline);
    }

    /* A group's count, and on the header and the list's line the pills of the states, each in its state's colour. */
    .pill {
        flex: none;
        font-size: 12px;
        line-height: 18px;
        padding: 0 8px;
        border-radius: 999px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    }

    .pills {
        flex: none;
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .state-pill {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 0 8px 0 6px;
        color: var(--pill);
        background: color-mix(in srgb, var(--pill) 15%, transparent);
        --mdc-icon-size: 14px;
    }

    /* Its size is set, as the icon draws itself only after the card has measured the pills. */
    .state-pill ha-icon {
        flex: none;
        display: flex;
        width: 14px;
        height: 14px;
    }

    .pills .short,
    .pills.short .long {
        display: none;
    }

    .pills.short .short {
        display: inline;
    }

    /* ---- The list ---- */

    /*
     * The list's rhythm: a row of players is 56 px and the grid's 8, and a group's own parts are 56 px less the 8 its last
     * row has no gap for, and the 16 to the next, so each adds 64 px, a sections view's row and its gap. The room under the header is what then ends the card on a
     * row's edge: 16 + 32 + 6, the list less its last 16, and 16 + 2 come to 56 more than whole rows, 64k - 8. Under
     * 400 px the padding is 12 on each side, so this room is 8 px more.
     */
    .look-header + .list {
        margin-top: 6px;
    }

    ha-card.narrow .look-header + .list {
        margin-top: 14px;
    }

    .list {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    /* Following its content, the list scrolls past list_rows. Held, it has what the card leaves it. */
    ha-card.follows .list {
        max-height: var(--steam-list);
    }

    /* A group: 8 px of padding on every side, its players on a grid 8 px apart, each avatar starting where the name does. */
    .panel {
        flex: none;
        padding: 8px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    }

    /* The name's 20 px line is in the middle of 32, so it has 14 px above it with the padding, and 14 under it to the
       first player with the grid's own 8, or to the panel's edge while folded. */
    .group-head {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        height: 32px;
        box-sizing: border-box;
        margin: 0;
        padding: 0 8px;
        border: 0;
        border-radius: 8px;
        background: none;
        font: inherit;
        color: inherit;
        text-align: start;
        cursor: pointer;
    }

    .group-head:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .group-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 14px;
        font-weight: 600;
        line-height: 20px;
    }

    /* A folded group shows the first few of its players beside its name. */
    .folded {
        display: flex;
        min-width: 0;
        overflow: hidden;
        margin-inline-start: 2px;
    }

    .mini {
        flex: none;
        display: block;
        width: 20px;
        height: 20px;
        border-radius: 5px;
        object-fit: cover;
        box-shadow: 0 0 0 2px var(--card-background-color, var(--ha-card-background, #fff));
    }

    .mini + .mini {
        margin-inline-start: -4px;
    }

    /* The chevron's arrow is narrower than its icon, so it stands in a 15 px box that clips. */
    .chev-end {
        flex: none;
        width: 15px;
        height: 20px;
        overflow: hidden;
        margin-inline-start: auto;
    }

    .chev-end > .chev {
        display: flex;
        width: 20px;
    }

    .chev {
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color);
        transition: transform var(--ha-animation-duration-normal, 250ms) ease;
    }

    .group-head[aria-expanded="true"] .chev {
        transform: rotate(90deg);
    }

    .fold {
        display: grid;
        grid-template-rows: 0fr;
        min-width: 0;
        transition: grid-template-rows var(--ha-animation-duration-normal, 250ms) ease;
    }

    .fold.open {
        grid-template-rows: 1fr;
    }

    .fold-in {
        min-height: 0;
        overflow: hidden;
    }

    .players {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        padding-top: 8px;
    }

    /* A player: the avatar 8 px inside on every side, 56 px in all, and the content in the middle of it. */
    .player {
        position: relative;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        box-sizing: border-box;
        padding: 8px;
        border-radius: 8px;
        overflow: hidden;
    }

    /* ---- A player's parts ---- */

    /* A button over the whole player takes its tap, under the game's link and above its pictures. */
    .cover {
        position: absolute;
        inset: 0;
        z-index: 1;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: inherit;
        background: none;
        cursor: pointer;
    }

    .cover:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .avatar-wrap,
    .details {
        position: relative;
        z-index: 2;
        pointer-events: none;
    }

    .avatar-wrap {
        flex: none;
        line-height: 0;
    }

    .avatar {
        display: block;
        width: 40px;
        height: 40px;
        border-radius: 8px;
        object-fit: cover;
        box-shadow: 0 0 0 2px var(--ring, var(--steam-offline));
    }

    .blank {
        display: block;
        background: var(--secondary-background-color);
    }

    .avatar.offline,
    .avatar.unavailable,
    .tip-face.offline,
    .tip-face.unavailable,
    .mini.offline,
    .mini.unavailable {
        filter: grayscale(1);
        opacity: 0.65;
    }

    /* The level sits in the corner of the avatar and grows with the number, its digits centred on their own height. */
    .level {
        position: absolute;
        right: -4px;
        bottom: -6px;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        box-sizing: border-box;
        border-radius: 8px;
        border: 1px solid var(--ring, var(--steam-offline));
        background: var(--card-background-color, var(--ha-card-background, #fff));
        color: var(--primary-text-color);
        font-size: 11px;
        text-align: center;
        font-variant-numeric: tabular-nums;
        text-box: trim-both cap alphabetic;
        padding-top: calc(11px - 1cap);
    }

    .details {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
    }

    /* Nothing wraps: every text is one line, cut short with its whole text as its tooltip. */
    .name,
    .seen,
    .state,
    .says {
        display: block;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .name {
        font-size: 14px;
        line-height: 20px;
        font-weight: 600;
    }

    .offline .name,
    .unavailable .name {
        font-weight: 500;
        color: var(--secondary-text-color);
    }

    .seen {
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* A game and its play time on one line: the time goes first where it doesn't fit, then the name is cut short. */
    .game {
        display: flex;
        align-items: center;
        min-width: 0;
        white-space: nowrap;
        font-size: 12px;
        line-height: 16px;
    }

    .game-icon {
        flex: none;
        width: 16px;
        height: 16px;
        border-radius: 3px;
        object-fit: cover;
        margin-inline-end: 4px;
    }

    .game-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        color: inherit;
        text-decoration: none;
    }

    /* The store's link takes its own clicks, over the player's cover. */
    a.game-name {
        pointer-events: auto;
    }

    a.game-name:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    .play-time {
        flex: none;
        margin-inline-start: 4px;
        color: var(--secondary-text-color);
    }

    .game.no-time .play-time {
        display: none;
    }

    /* The game's picture lies behind the player, fading out towards the name. */
    .row-picture {
        position: absolute;
        top: 0;
        right: 0;
        height: 100%;
        width: 60%;
        object-fit: cover;
        opacity: 0.35;
        mask-image: linear-gradient(to right, transparent, black 85%);
    }

    /* A glow in the card's colour keeps the text readable over the picture's own lettering. */
    .row-picture ~ .details,
    .line-picture ~ .line-rest {
        --halo: var(--card-background-color, var(--ha-card-background, #fff));
        text-shadow:
            0 0 2px var(--halo),
            0 0 4px var(--halo),
            0 0 8px var(--halo);
    }

    /* ---- One player's own card ---- */

    ha-card.player-card {
        padding: 0;
    }

    /* The avatar as far from the left edge as from the top and bottom, and the logo as far from the right. */
    .big {
        position: relative;
        flex: 1 1 auto;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        padding: 0 11px;
        border-radius: inherit;
        overflow: hidden;
    }

    .big .avatar {
        width: 64px;
        height: 64px;
        border-radius: 10px;
    }

    .big .level {
        height: 18px;
        min-width: 18px;
        border-radius: 9px;
        padding-top: calc(12px - 1cap);
    }

    .big .name {
        font-size: 20px;
        line-height: 24px;
        font-weight: 500;
    }

    .state {
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
    }

    .big .game {
        font-size: 14px;
        line-height: 20px;
        margin-top: 2px;
    }

    .big .game-icon {
        width: 20px;
        height: 20px;
        margin-inline-end: 6px;
    }

    .hero,
    .big-picture {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .hero {
        object-position: 70% 40%;
    }

    /* A game without a hero picture: its own picture, dimmed and faded from the right. */
    .big-picture {
        opacity: 0.28;
        mask-image: linear-gradient(to right, transparent, black 60%);
    }

    /* The shade goes by pixels, not percent, so the text is always on the card's own colour. */
    .shade {
        --shade-colour: var(--card-background-color, var(--ha-card-background, #fff));
        position: absolute;
        inset: 0;
        background: linear-gradient(
            to right,
            var(--shade-colour) 0,
            var(--shade-colour) 200px,
            color-mix(in srgb, var(--shade-colour) 70%, transparent) 290px,
            transparent 400px
        );
    }

    .logo {
        position: absolute;
        right: 11px;
        top: 50%;
        transform: translateY(-50%);
        height: 72%;
        max-width: 38%;
        object-fit: contain;
        filter: drop-shadow(0 2px 6px rgb(0 0 0 / 0.6));
        pointer-events: none;
    }

    /* The text keeps clear of the logo, which may take up to 38 % of the card, but for the game's name. */
    .big.with-logo .details {
        padding-right: calc(38cqw + 8px);
    }

    .big.with-logo .game {
        margin-right: calc(-38cqw - 8px);
    }

    /* Under 360 px of card the logo would sit on the name, which says the same. */
    @container (max-width: 358px) {
        .logo {
            display: none;
        }
        .big.with-logo .details {
            padding-right: 0;
        }
        .big.with-logo .game {
            margin-right: 0;
        }
    }

    /* The Steam logo behind a player in no game, as tall as the avatar: its word mark, or the mark alone. */
    .steam-logo {
        position: absolute;
        right: 11px;
        top: 50%;
        transform: translateY(-50%);
        width: calc(64px * 467 / 143);
        height: 64px;
        opacity: 0.15;
        pointer-events: none;
    }

    .steam-logo.mark {
        width: 64px;
    }

    .steam-svg {
        display: block;
        width: 100%;
        height: 100%;
        fill: var(--primary-text-color);
    }

    /* Every wording of the state line, laid out unseen so the logo can be chosen by the longest. */
    .wordings {
        position: absolute;
        visibility: hidden;
        pointer-events: none;
        font-size: 13px;
        line-height: 18px;
        white-space: nowrap;
    }

    .wordings > span {
        display: block;
        width: max-content;
    }

    /* ---- The lines ---- */

    /* One player's line has the list's 40 px avatar with 8 px around it, tighter than the shared line's. */
    ha-card.player-line {
        padding: 7px;
        overflow: hidden;
    }

    .player-line .name {
        font-size: 16px;
        line-height: 24px;
        font-weight: 500;
        flex: 0 1 auto;
    }

    .line-rest {
        position: relative;
        z-index: 2;
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
        white-space: nowrap;
        pointer-events: none;
    }

    .line-rest .game {
        font-size: 13px;
        line-height: 20px;
        color: var(--primary-text-color);
    }

    .line-picture {
        position: absolute;
        top: 0;
        right: 0;
        height: 100%;
        width: 70%;
        object-fit: cover;
        opacity: 0.3;
        mask-image: linear-gradient(to right, transparent, black 80%);
    }

    /* The list's line opens its popup below the card. */
    ha-card.list-line {
        overflow: visible;
    }

    .list-line .look-line-main {
        color: var(--primary-text-color);
    }

    /* The pills and avatars keep their width, so where they don't fit it shows as the title being cut short. */
    .list-line .line-rest {
        flex: none;
        margin-inline-start: auto;
    }

    button.line-rest {
        align-self: stretch;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        font: inherit;
        color: var(--secondary-text-color);
        cursor: pointer;
        pointer-events: auto;
    }

    button.line-rest:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
        border-radius: 8px;
    }

    /* A strip of the game's portrait, from the line's top to its bottom, with the player's avatar on it. */
    .strips {
        flex: none;
        display: flex;
        gap: 4px;
        align-self: stretch;
        margin-block: -12px;
    }

    .strip {
        position: relative;
        width: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }

    .capsule {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.7;
        mask-image: linear-gradient(to bottom, transparent, black 25%, black 75%, transparent);
    }

    .face {
        position: relative;
        display: block;
        width: 22px;
        height: 22px;
        border-radius: 5px;
        object-fit: cover;
        box-shadow:
            0 0 0 2px var(--face),
            0 2px 6px rgb(0 0 0 / 0.5);
    }

    .strip.offline .face,
    .strip.unavailable .face {
        filter: grayscale(0.6) brightness(0.8);
    }

    /* The players of any state the line's avatars have no room for. */
    .more {
        flex: none;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        font-size: 12px;
        line-height: 18px;
        padding: 0 6px;
        border-radius: 999px;
    }

    /* The tooltip's box, with a block for each player on the line: avatar and name, then the game and its time or the state. */
    .tip {
        position: absolute;
        z-index: 3;
        right: 6px;
        top: calc(100% + 6px);
        width: max-content;
        max-width: min(320px, calc(100% - 12px));
        box-sizing: border-box;
        padding: 8px;
        border-radius: 8px;
        font-size: 11px;
        line-height: 15px;
        color: var(--primary-text-color);
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        pointer-events: none;
    }

    .tip.above {
        top: auto;
        bottom: calc(100% + 6px);
    }

    .tip[hidden] {
        display: none;
    }

    .tip.pinned {
        pointer-events: auto;
    }

    /* Its players scroll when the window has too little room for them, the bar in the middle of the box's padding. */
    .tip-in.look-scroll {
        --look-pad: 8px;
        --look-before-bar: 2px;
        /* Room for the avatars' rings, which a scroller would clip at its edges. */
        padding-block: 2px;
        padding-inline-start: 2px;
    }

    /* The avatar as tall as the name and the line under it together, 16, 1 and 15 px. */
    .tip-block {
        display: grid;
        grid-template-columns: 32px minmax(0, 1fr);
        grid-template-rows: 16px 15px;
        column-gap: 8px;
        row-gap: 1px;
        align-items: center;
    }

    .tip-block + .tip-block {
        margin-top: 8px;
    }

    .tip-title {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        line-height: 16px;
        font-weight: 600;
    }

    .tip-face {
        grid-row: 1 / 3;
        display: block;
        width: 32px;
        height: 32px;
        border-radius: 6px;
        object-fit: cover;
        box-shadow: 0 0 0 2px var(--ring, var(--steam-offline));
    }

    .tip-state {
        font-size: 11px;
        line-height: 15px;
        color: var(--secondary-text-color);
    }

    .tip .game {
        min-width: 0;
        font-size: 11px;
        line-height: 15px;
    }

    .tip .game-icon {
        width: 14px;
        height: 14px;
    }

    /* ---- Hover ---- */

    @media (hover: hover) {
        .cover:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        }

        .group-head:hover .chev,
        button.line-rest:hover .says {
            color: var(--primary-text-color);
        }

        a.game-name:hover {
            text-decoration: underline;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .fold,
        .chev,
        ha-card.look-sliding {
            transition: none;
        }
    }
`;
