import type { Layout, SteamCardCompactConfig, Tap } from "./types";

/** Replaced at build time with the version in package.json. */
declare const __CARD_VERSION__: string;

export const CARD_VERSION = __CARD_VERSION__;

/** Players are grouped in this order: those in a game first, then by the state Steam reports. */
export const STATUSES = [
    "ingame",
    "online",
    "busy",
    "looking_to_play",
    "looking_to_trade",
    "away",
    "snooze",
    "offline",
    "unavailable",
] as const;

/** A pill for everyone in none of the states the other pills count. */
export const OTHERS = "others";

/** What the list's pills count when the configuration doesn't say, which is what its status text said before them. */
export const DEFAULT_PILL_STATES = ["ingame", "online"];

/** Whose avatars the list's line shows when the configuration doesn't say. */
export const DEFAULT_AVATAR_STATES = ["ingame"];

/** Each state's icon on its pill. */
export const STATE_ICONS: Record<string, string> = {
    ingame: "mdi:gamepad-variant",
    online: "mdi:account",
    busy: "mdi:minus-circle",
    looking_to_play: "mdi:account-search",
    looking_to_trade: "mdi:swap-horizontal",
    away: "mdi:clock-outline",
    snooze: "mdi:sleep",
    offline: "mdi:account-off",
    unavailable: "mdi:help-circle-outline",
    [OTHERS]: "mdi:account-multiple",
};

/** The icon of the list's header and line when the configuration doesn't say. */
export const DEFAULT_ICON = "mdi:steam";

/** The icon the list draws, or an empty string for none. */
export function iconOf({ icon }: Pick<SteamCardCompactConfig, "icon">): string {
    return (icon ?? DEFAULT_ICON).trim();
}

export const TAPS: Tap[] = ["more_info", "profile"];
export const DEFAULT_TAP: Tap = "more_info";

export const LAYOUTS: Layout[] = ["auto", "list", "player", "line"];

export const STEAM_PREFIX = "sensor.steam_";

/** A game's page in the Steam store, opened from the game's name. */
export const STORE_URL = "https://store.steampowered.com/app/";

/** The list's greatest height in rows while it follows its content, as a group folded open takes a few. */
export const DEFAULT_LIST_ROWS = 8;

/** The fewest rows the list can be held to: its header and one group with a row of players. */
export const LIST_MIN_ROWS = 3;

/** What the card draws: the list or one player, each in full or as a line. */
export type Kind = "list" | "player" | "list-line" | "player-line";

/** Whether the configuration names one player, rather than a list of them or every player there is. */
function single(config: Partial<SteamCardCompactConfig>): boolean {
    return !config.auto_populate && typeof config.entity === "string";
}

/**
 * Whether the card is of one player, whose tap may be any action, rather than of several. A card that finds its players
 * by itself is of several, however many it finds.
 */
export function ofOne({ auto_populate, entity }: Partial<SteamCardCompactConfig>): boolean {
    return !auto_populate && (typeof entity === "string" || entity?.length === 1);
}

export function kindOf(config: Partial<SteamCardCompactConfig>): Kind {
    const layout = config.layout ?? "auto";
    if (layout === "line") {
        return single(config) ? "player-line" : "list-line";
    }
    if (layout === "auto") {
        return single(config) ? "player" : "list";
    }
    return layout;
}
