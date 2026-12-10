import type { Layout, SteamCardCompactConfig } from "./types";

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
