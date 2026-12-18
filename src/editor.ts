/**
 * The card's visual editor: the layout first, then the list's title and icon, the players, what the layout shows, the
 * names to show instead of the players' own, the list's greatest height, and what a tap does. Options of another layout
 * stay in the YAML, unread, so switching back brings them back. Home Assistant provides ha-form and the selectors.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import {
    DEFAULT_AVATAR_STATES,
    DEFAULT_ICON,
    DEFAULT_LIST_ROWS,
    DEFAULT_PILL_STATES,
    DEFAULT_TAP,
    OTHERS,
    STATUSES,
    TAPS,
    iconOf,
    kindOf,
    ofOne,
} from "./const";
import { dropdown, editorHelperStyle, helperOf, interactionsSection, layoutField, listRowsField } from "./editor-parts";
import type { HomeAssistant } from "./hass";
import { steamPlayers } from "./friends";
import { heightStyle } from "./list-size";
import { languageOf, translate } from "./localize/localize";
import type { SteamCardCompactConfig } from "./types";

interface SchemaEntry {
    name: string;
}

const DEFAULTS: Record<string, unknown> = {
    layout: "auto",
    icon: DEFAULT_ICON,
    icon_color: true,
    tap: DEFAULT_TAP,
    game_background: true,
    auto_populate: false,
    hide_offline: false,
    pills: true,
};

/** The lists of states that are left out of the configuration while they are the defaults, whatever their order. */
const DEFAULT_STATES = { pill_states: DEFAULT_PILL_STATES, avatar_states: DEFAULT_AVATAR_STATES };

function states(values: readonly string[], text: (key: string) => string) {
    return { select: { multiple: true, mode: "list", options: values.map((value) => ({ value, label: text(`statuses.${value}`) })) } };
}

/** One player has a switch for their page on Steam and, while it is off, the three actions. Several have one choice for all. */
function taps(config: SteamCardCompactConfig, text: (key: string) => string): Record<string, unknown>[] {
    if (!ofOne(config)) {
        return [dropdown("tap", TAPS, text)];
    }
    return [{ name: "open_profile", selector: { boolean: {} } }, ...(config.tap === "profile" ? [] : [interactionsSection()])];
}

function schema(hass: HomeAssistant, config: SteamCardCompactConfig, text: (key: string) => string): Record<string, unknown>[] {
    // The Steam players there are, so the pickers offer them and nothing else
    const players = steamPlayers(hass);
    const kind = kindOf(config);
    const listed = kind === "list" || kind === "list-line";
    const held = heightStyle(config, "grid") !== "";
    return [
        layoutField(["auto", "list", "player", "line"], text),
        ...(listed
            ? [
                  { name: "title", selector: { text: {} } },
                  { name: "icon", selector: { icon: {} } },
                  ...(iconOf(config) ? [{ name: "icon_color", selector: { boolean: {} } }] : []),
              ]
            : []),
        ...(config.auto_populate === true
            ? []
            : [
                  {
                      name: "entity",
                      required: true,
                      selector: { entity: { multiple: true, domain: "sensor", include_entities: players } },
                  },
              ]),
        { name: "auto_populate", selector: { boolean: {} } },
        ...(listed
            ? [
                  { name: "pills", selector: { boolean: {} } },
                  ...(config.pills === false ? [] : [{ name: "pill_states", selector: states([...STATUSES, OTHERS], text) }]),
              ]
            : []),
        ...(kind === "list-line" ? [{ name: "avatar_states", selector: states(STATUSES, text) }] : []),
        ...(kind === "list"
            ? [
                  { name: "folded_groups", selector: states(STATUSES, text) },
                  { name: "hide_offline", selector: { boolean: {} } },
              ]
            : []),
        { name: "game_background", selector: { boolean: {} } },
        {
            name: "name_overrides",
            selector: {
                object: {
                    multiple: true,
                    label_field: "name",
                    description_field: "entity",
                    fields: {
                        entity: {
                            label: text("editor.override_entity"),
                            required: true,
                            selector: { entity: { domain: "sensor", include_entities: players } },
                        },
                        name: { label: text("editor.override_name"), required: true, selector: { text: {} } },
                    },
                },
            },
        },
        ...(kind === "list" ? listRowsField(held) : []),
        // The list's line opens no player, so it has nothing to tap.
        ...(kind === "list-line" ? [] : taps(config, text)),
    ];
}

@customElement("steam-card-compact-editor")
export class SteamCardCompactEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: SteamCardCompactConfig = { type: "custom:steam-card-compact" };

    static styles = editorHelperStyle;

    public setConfig(config: SteamCardCompactConfig): void {
        this.config = { ...config };
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass) {
            return nothing;
        }
        // One player named in YAML is a string; the picker works with a list.
        const entity = typeof this.config.entity === "string" ? [this.config.entity] : this.config.entity;
        // Two forms, so that the name overrides' helper, which Home Assistant's list of objects doesn't show, sits under them.
        const fields = schema(this.hass, this.config, (key) => this.text(key));
        const split = fields.findIndex((field) => field.name === "name_overrides") + 1;
        const form = (part: typeof fields) =>
            html`<ha-form
                .hass=${this.hass}
                .data=${this.data(entity)}
                .schema=${part}
                .computeLabel=${(entry: SchemaEntry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry: SchemaEntry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>`;
        return html`${form(fields.slice(0, split))}
            <p class="editor-helper">${this.text("editor.name_overrides_helper")}</p>
            ${split < fields.length ? form(fields.slice(split)) : nothing}`;
    }

    /** The configuration with the defaults filled in after its own keys, so an option set later goes to its end. */
    private data(entity: string[] | undefined): Record<string, unknown> {
        const data: Record<string, unknown> = { ...this.config, entity, open_profile: this.config.tap === "profile" };
        for (const [key, value] of Object.entries({ ...DEFAULTS, ...DEFAULT_STATES, list_rows: DEFAULT_LIST_ROWS })) {
            data[key] ??= value;
        }
        return data;
    }

    private valueChanged(event: CustomEvent<{ value: SteamCardCompactConfig }>): void {
        const { open_profile: opens, ...config }: SteamCardCompactConfig = event.detail.value;
        if (ofOne(this.config)) {
            config.tap = opens ? "profile" : "more_info";
        }

        // One player is kept as a string, for their own card. A configuration that was a list stays
        // one, so a list of one player isn't turned into a player's card by an edit of something else.
        if (Array.isArray(config.entity)) {
            if (config.entity.length === 0) {
                delete config.entity;
            } else if (config.entity.length === 1 && !Array.isArray(this.config.entity) && (config.layout ?? "auto") !== "list") {
                config.entity = config.entity[0];
            }
        }
        if (config.auto_populate) {
            delete config.entity;
        }
        // An empty title brings the default back, as a space is the way to have none. An emptied number means the default.
        // A cleared icon is none, as an icon left out is the default.
        config.icon ??= "";
        for (const key of ["title", "list_rows"] as const) {
            if (config[key] === "" || config[key] === undefined || config[key] === null) {
                delete config[key];
            }
        }
        // The standard actions are for a card of one player, so a card of several is saved without them.
        if (config.auto_populate || (Array.isArray(config.entity) && config.entity.length > 1)) {
            delete config.tap_action;
            delete config.hold_action;
            delete config.double_tap_action;
        }
        if (config.list_rows === DEFAULT_LIST_ROWS) {
            delete config.list_rows;
        }
        for (const key of ["name_overrides", "folded_groups"] as const) {
            if (Array.isArray(config[key]) && config[key].length === 0) {
                delete config[key];
            }
        }
        // The defaults are shown in the form but left out of the configuration, so it stays short. A list of no states is
        // kept, as it means none.
        for (const [key, value] of Object.entries(DEFAULTS)) {
            if (config[key] === value) {
                delete config[key];
            }
        }
        for (const [key, value] of Object.entries(DEFAULT_STATES)) {
            const chosen = config[key];
            if (Array.isArray(chosen) && chosen.length === value.length && value.every((status) => chosen.includes(status))) {
                delete config[key];
            }
        }

        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
    }

    private text(key: string): string {
        return translate(this.language(), key);
    }

    private helper(name: string): string | undefined {
        return helperOf((key) => this.text(key), name, this.text("common.title"));
    }

    private language(): string {
        return languageOf(this.hass);
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "steam-card-compact-editor": SteamCardCompactEditor;
    }
}
