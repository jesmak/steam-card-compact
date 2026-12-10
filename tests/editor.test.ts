import { beforeEach, describe, expect, it } from "vitest";

import "../src/editor";
import type { SteamCardCompactEditor } from "../src/editor";
import type { HassEntity, HomeAssistant } from "../src/hass";
import type { SteamCardCompactConfig } from "../src/types";

function player(id: string): HassEntity {
    return { entity_id: id, state: "online", attributes: {} };
}

const hass: HomeAssistant = {
    locale: { language: "en" },
    states: {
        "sensor.steam_abc": player("sensor.steam_abc"),
        "sensor.steam_def": player("sensor.steam_def"),
        "sensor.kitchen": player("sensor.kitchen"),
    },
};

async function editor(config: Partial<SteamCardCompactConfig> = {}): Promise<SteamCardCompactEditor> {
    const element = document.createElement("steam-card-compact-editor") as SteamCardCompactEditor;
    element.setConfig({ type: "custom:steam-card-compact", entity: ["sensor.steam_abc"], ...config } as never);
    element.hass = hass;
    document.body.append(element);
    await element.updateComplete;
    return element;
}

function form(element: SteamCardCompactEditor): HTMLElement & { schema: Array<Record<string, unknown>>; data: Record<string, unknown> } {
    const found = element.shadowRoot?.querySelector("ha-form");
    if (!found) {
        throw new Error("the editor rendered no form");
    }
    return found as HTMLElement & { schema: Array<Record<string, unknown>>; data: Record<string, unknown> };
}

function changesOf(element: SteamCardCompactEditor): SteamCardCompactConfig[] {
    const changes: SteamCardCompactConfig[] = [];
    element.addEventListener("config-changed", (event) => {
        changes.push((event as CustomEvent<{ config: SteamCardCompactConfig }>).detail.config);
    });
    return changes;
}

function change(element: SteamCardCompactEditor, value: Record<string, unknown>): void {
    form(element).dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
}

beforeEach(() => {
    document.body.innerHTML = "";
});

describe("the visual editor", () => {
    // The editor's fields, across both of its forms.
    const names = async (config: Partial<SteamCardCompactConfig>) =>
        [...(await editor(config)).shadowRoot!.querySelectorAll("ha-form")].flatMap((found) =>
            (found as unknown as { schema: Array<Record<string, unknown>> }).schema.map((entry) => entry.name),
        );

    it("asks the list for its title, icon, folded groups, offline players and greatest height", async () => {
        expect(await names({})).toEqual([
            "layout",
            "title",
            "icon",
            "entity",
            "auto_populate",
            "pills",
            "pill_states",
            "folded_groups",
            "hide_offline",
            "game_background",
            "name_overrides",
            "list_rows",
            "interactions",
        ]);
    });

    it("leaves the greatest height out while the list is held to its rows", async () => {
        expect(await names({ grid_options: { rows: 5 } })).not.toContain("list_rows");
    });

    it("asks one player's card and line nothing of the list's", async () => {
        const own = ["layout", "entity", "auto_populate", "game_background", "name_overrides", "interactions"];
        expect(await names({ entity: "sensor.steam_abc" })).toEqual(own);
        expect(await names({ entity: "sensor.steam_abc", layout: "line" })).toEqual(own);
    });

    it("asks the list's line for its title and icon, and no actions, as it has no player to tap", async () => {
        expect(await names({ layout: "line" })).toEqual([
            "layout",
            "title",
            "icon",
            "entity",
            "auto_populate",
            "pills",
            "pill_states",
            "avatar_states",
            "game_background",
            "name_overrides",
        ]);
    });

    it("offers the layouts by name and the folded groups by state", async () => {
        const schema = form(await editor()).schema;
        const options = (name: string) =>
            (schema.find((entry) => entry.name === name)?.selector as { select: { options: Array<{ value: string; label: string }> } })
                .select.options;
        expect(options("layout").map((option) => option.label)).toEqual(["Automatic", "List", "One player", "Line"]);
        expect(options("folded_groups")[0]).toEqual({ value: "ingame", label: "In game" });
        expect(options("folded_groups").at(-1)).toEqual({ value: "unavailable", label: "Unavailable" });
    });

    it("asks for each name as a player and the name to show", async () => {
        const overrides = form(await editor()).schema.find((entry) => entry.name === "name_overrides");
        const object = (overrides?.selector as { object: { multiple: boolean; fields: Record<string, { selector: unknown }> } }).object;
        expect(object.multiple).toBe(true);
        expect(Object.keys(object.fields)).toEqual(["entity", "name"]);
        expect(object.fields.entity.selector).toEqual({
            entity: { domain: "sensor", include_entities: ["sensor.steam_abc", "sensor.steam_def"] },
        });
    });

    it("offers the Steam players and nothing else", async () => {
        const entity = form(await editor()).schema.find((entry) => entry.name === "entity")!;
        expect(entity.selector).toEqual({
            entity: {
                multiple: true,
                domain: "sensor",
                include_entities: ["sensor.steam_abc", "sensor.steam_def"],
            },
        });
    });

    it("leaves the players out when every player is listed by itself", async () => {
        const names = form(await editor({ auto_populate: true, entity: undefined })).schema.map((entry) => entry.name);
        expect(names).not.toContain("entity");
    });

    it("shows one player as a list, the way the picker works", async () => {
        expect(form(await editor({ entity: "sensor.steam_abc" })).data.entity).toEqual(["sensor.steam_abc"]);
    });

    it("keeps one player as one player", async () => {
        const element = await editor({ entity: "sensor.steam_abc" });
        const changes = changesOf(element);
        change(element, { type: "custom:steam-card-compact", entity: ["sensor.steam_abc"], title: "Mine" });
        expect(changes[0].entity).toBe("sensor.steam_abc");
    });

    it("keeps a list of one player a list when something else is edited", async () => {
        const element = await editor({ entity: ["sensor.steam_abc"] });
        const changes = changesOf(element);
        change(element, { type: "custom:steam-card-compact", entity: ["sensor.steam_abc"], title: "Mine" });
        expect(changes[0].entity).toEqual(["sensor.steam_abc"]);
    });

    it("keeps a list a list when the list layout is chosen", async () => {
        const element = await editor({ entity: "sensor.steam_abc" });
        const changes = changesOf(element);
        change(element, { type: "custom:steam-card-compact", entity: ["sensor.steam_abc"], layout: "list" });
        expect(changes[0].entity).toEqual(["sensor.steam_abc"]);
    });

    it("keeps the defaults and the empty fields out of the configuration", async () => {
        const element = await editor();
        const changes = changesOf(element);
        change(element, {
            type: "custom:steam-card-compact",
            entity: ["sensor.steam_abc", "sensor.steam_def"],
            layout: "auto",
            game_background: true,
            auto_populate: false,
            hide_offline: false,
            pills: true,
            pill_states: ["online", "ingame"],
            avatar_states: ["ingame"],
            list_rows: 8,
            title: "",
            icon: "",
            folded_groups: [],
            name_overrides: [],
        });
        expect(changes[0]).toEqual({
            type: "custom:steam-card-compact",
            entity: ["sensor.steam_abc", "sensor.steam_def"],
        });
    });

    it("fills the defaults in after the card's own keys, so an option set in the form goes to the end of the YAML", async () => {
        const keys = Object.keys(form(await editor({ title: "Mine" })).data);
        expect(keys.slice(0, 3)).toEqual(["type", "entity", "title"]);
        expect(keys).toContain("pill_states");
    });

    it("asks for the pills' states only while the pills are on", async () => {
        expect(await names({ pills: false })).not.toContain("pill_states");
        expect(await names({})).toContain("pill_states");
    });

    it("keeps pill states other than the defaults", async () => {
        const element = await editor();
        const changes = changesOf(element);
        change(element, { type: "custom:steam-card-compact", entity: ["sensor.steam_abc"], pill_states: ["ingame"] });
        expect(changes[0].pill_states).toEqual(["ingame"]);
    });

    it("keeps a list of no avatar states, as it means no avatars", async () => {
        const element = await editor({ layout: "line" });
        const changes = changesOf(element);
        change(element, { type: "custom:steam-card-compact", entity: ["sensor.steam_abc"], layout: "line", avatar_states: [] });
        expect(changes[0].avatar_states).toEqual([]);
    });

    it("keeps chosen folded groups and a greatest height in the configuration", async () => {
        const element = await editor();
        const changes = changesOf(element);
        change(element, { type: "custom:steam-card-compact", entity: ["sensor.steam_abc"], folded_groups: ["offline"], list_rows: 4 });
        expect(changes[0]).toEqual({
            type: "custom:steam-card-compact",
            entity: ["sensor.steam_abc"],
            folded_groups: ["offline"],
            list_rows: 4,
        });
    });

    it("drops the players when every player is listed by itself", async () => {
        const element = await editor();
        const changes = changesOf(element);
        change(element, {
            type: "custom:steam-card-compact",
            entity: ["sensor.steam_abc"],
            auto_populate: true,
        });
        expect(changes[0]).toEqual({ type: "custom:steam-card-compact", auto_populate: true });
    });
});
