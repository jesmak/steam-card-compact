import type { ActionConfig, LovelaceCardConfig } from "./hass";
import type { SizeConfig } from "./list-size";

/**
 * `list` lists the players, `player` is one player's own card, `line` a single row of either, and `auto` the list unless
 * one player is named.
 */
export type Layout = "auto" | "list" | "player" | "line";

export interface SteamCardCompactConfig extends LovelaceCardConfig, SizeConfig {
    /** One player for their own card or line, or several for the list. Left out when auto_populate is on. */
    entity?: string | string[];
    layout?: Layout;
    title?: string;
    /** An icon in a disc before the list's title. */
    icon?: string;
    /** Draws the game's picture behind the player. */
    game_background?: boolean;
    /** Lists every Steam player there is. */
    auto_populate?: boolean;
    /** The groups of the list that start folded, by state. */
    folded_groups?: string[];
    /** Leaves the offline players out of the list. */
    hide_offline?: boolean;
    /** Pills in the list's header and on its line that count the players in some states. */
    pills?: boolean;
    /** The states the pills count, in `STATUSES` with `others` for everyone else. */
    pill_states?: string[];
    /** The states whose players the list's line shows as avatars. */
    avatar_states?: string[];
    /** Hides the list's scrollbar, its room still kept. */
    hide_scrollbar?: boolean;
    name_overrides?: NameOverride[];
    tap_action?: ActionConfig;
    hold_action?: ActionConfig;
    double_tap_action?: ActionConfig;
}

export interface NameOverride {
    entity: string;
    name: string;
}
