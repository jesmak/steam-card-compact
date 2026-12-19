import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { browserLanguage, translate } from "../src/localize/localize";
import "../src/steam-card-compact";
import type { SteamCardCompact } from "../src/steam-card-compact";
import type { EntityRegistryEntry, HassEntity, HomeAssistant } from "../src/hass";
import type { SteamCardCompactConfig } from "../src/types";

function player(id: string, values: Partial<HassEntity["attributes"]> & { state?: string } = {}): HassEntity {
    const { state = "online", ...attributes } = values;
    return {
        entity_id: id,
        state,
        attributes: { friendly_name: id.replace("sensor.steam_", ""), ...attributes },
    };
}

function hass(...players: HassEntity[]): HomeAssistant {
    return {
        locale: { language: "en" },
        states: Object.fromEntries(players.map((entity) => [entity.entity_id, entity])),
    };
}

/**
 * A player as the integration makes them now: the account sensor, and the now playing, level and picture
 * entities of the same device. `game` is what the now playing sensor says.
 */
function device(
    name: string,
    game?: string,
    extra: { hero?: string; logo?: string; capsule?: string; since?: string; state?: string } = {},
): HomeAssistant {
    const id = `sensor.steam_${name}`;
    const picture = (key: string, url: string | undefined): HassEntity => ({
        entity_id: `image.${name}_${key}`,
        state: url ? "2026-09-16T10:00:00" : "unavailable",
        attributes: { entity_picture: url },
    });
    const states: HassEntity[] = [
        player(id, { state: extra.state ?? "online" }),
        {
            entity_id: `sensor.${name}_now_playing`,
            state: game ?? "unknown",
            attributes: { app_id: game ? "427520" : null, entity_picture: game ? "/icon.jpg" : undefined },
            last_changed: extra.since,
        },
        { entity_id: `sensor.${name}_level`, state: "42", attributes: {} },
        picture("library_hero", extra.hero),
        picture("library_logo", extra.logo),
        picture("header_capsule", game ? "/header" : undefined),
        picture("library_capsule", extra.capsule),
    ];
    const keys = ["account", "now_playing", "level", "library_hero", "library_logo", "header_capsule", "library_capsule"];
    const entities: Record<string, EntityRegistryEntry> = Object.fromEntries(
        states.map((entity, index) => [
            entity.entity_id,
            { entity_id: entity.entity_id, device_id: name, platform: "steam_online", translation_key: keys[index] },
        ]),
    );
    return { locale: { language: "en" }, states: Object.fromEntries(states.map((entity) => [entity.entity_id, entity])), entities };
}

function merge(...parts: HomeAssistant[]): HomeAssistant {
    return {
        locale: { language: "en" },
        states: Object.assign({}, ...parts.map((part) => part.states)),
        entities: Object.assign({}, ...parts.map((part) => part.entities)),
    };
}

async function card(state: HomeAssistant, config: Partial<SteamCardCompactConfig>, layout?: string): Promise<SteamCardCompact> {
    const element = document.createElement("steam-card-compact") as SteamCardCompact;
    element.setConfig({ type: "custom:steam-card-compact", ...config } as never);
    element.hass = state;
    element.layout = layout;
    document.body.append(element);
    await element.updateComplete;
    return element;
}

function shadow(element: SteamCardCompact): ShadowRoot {
    const root = element.shadowRoot;
    if (!root) {
        throw new Error("the card rendered nothing");
    }
    return root;
}

/** The card's private parts that measure, called directly, as happy-dom lays nothing out and draws no frames. */
type Measured = {
    fillRows(card: HTMLElement): void;
    fitRest(card: HTMLElement): void;
    fitLogo(card: HTMLElement): void;
    fitGames(): void;
    placeTip(card: HTMLElement): void;
    fitStage: number;
};
const inside = (element: SteamCardCompact) => element as unknown as Measured;
const haCard = (element: SteamCardCompact) => shadow(element).querySelector<HTMLElement>("ha-card")!;

function groupsOf(root: ShadowRoot): (string | undefined)[] {
    return [...root.querySelectorAll(".group-name")].map((node) => node.textContent?.trim());
}

function actionsOf(element: SteamCardCompact): Array<{ config: Record<string, unknown>; action: string }> {
    const fired: Array<{ config: Record<string, unknown>; action: string }> = [];
    element.addEventListener("hass-action", (event) => fired.push((event as CustomEvent).detail));
    return fired;
}

const configOf = (extra: Record<string, unknown>) => ({ type: "custom:steam-card-compact", ...extra }) as never;

beforeEach(() => {
    document.body.innerHTML = "";
});

afterEach(() => {
    vi.restoreAllMocks();
});

describe("the list", () => {
    it("follows its size again after a move that also hands it a new hass", async () => {
        const observed: Element[] = [];
        vi.stubGlobal(
            "ResizeObserver",
            class {
                observe = (element: Element) => observed.push(element);
                unobserve = () => undefined;
                disconnect = () => observed.splice(0);
            },
        );
        const element = await card(hass(player("sensor.steam_a")), { entity: "sensor.steam_a" });
        vi.unstubAllGlobals();
        const shown = element.shadowRoot!.querySelector("ha-card");
        expect(observed).toContain(shown);
        element.remove();
        expect(observed).toHaveLength(0);
        document.body.append(element);
        element.hass = { ...element.hass! };
        await element.updateComplete;
        expect(observed).toContain(shown);
    });

    it("lists the players it was given in groups, those in a game first, then by what they are doing", async () => {
        const state = hass(
            player("sensor.steam_abc", { game: "Factorio" }),
            player("sensor.steam_ghi"),
            player("sensor.steam_def", { state: "offline", last_online: "2026-09-15T12:00:00Z" }),
        );
        const root = shadow(await card(state, { entity: ["sensor.steam_abc", "sensor.steam_def", "sensor.steam_ghi"] }));

        expect(groupsOf(root)).toEqual(["In game", "Online", "Offline"]);
        expect([...root.querySelectorAll(".group-head .pill")].map((pill) => pill.textContent?.trim())).toEqual(["1", "1", "1"]);
        expect(root.querySelectorAll(".panel .player")).toHaveLength(3);
        expect(root.textContent).toContain("Factorio");
    });

    it("gives every state Steam reports a group of its own", async () => {
        const state = hass(
            player("sensor.steam_a", { state: "busy" }),
            player("sensor.steam_b", { state: "looking_to_play" }),
            player("sensor.steam_c", { state: "looking_to_trade" }),
            player("sensor.steam_d", { state: "snooze" }),
        );
        const root = shadow(await card(state, { auto_populate: true }));
        expect(groupsOf(root)).toEqual(["Busy", "Looking to play", "Looking to trade", "Snoozing"]);
    });

    it("has a title of its own in the viewer's language, or the one it was given", async () => {
        const one = hass(player("sensor.steam_abc"));
        const title = async (state: HomeAssistant, extra: Partial<SteamCardCompactConfig> = {}) =>
            shadow(await card(state, { entity: ["sensor.steam_abc"], ...extra }))
                .querySelector(".look-title")
                ?.textContent?.trim();
        expect(await title(one)).toBe("Steam friends");
        expect(await title({ ...one, locale: { language: "fi" } })).toBe("Steam-kaverit");
        expect(await title(one, { title: "Steam buddies" })).toBe("Steam buddies");
    });

    it("has no header at all, nor its pill, with no title and no icon", async () => {
        const one = hass(player("sensor.steam_abc"));
        const bare = shadow(await card(one, { entity: ["sensor.steam_abc"], title: " ", icon: "" }));
        expect(bare.querySelector(".look-header")).toBeNull();
        expect(bare.querySelector(".state-pill")).toBeNull();

        const icon = shadow(await card(one, { entity: ["sensor.steam_abc"], title: " ", icon: "mdi:pistol" }));
        expect(icon.querySelector(".look-header .look-disc ha-icon")?.getAttribute("icon")).toBe("mdi:pistol");
        expect(icon.querySelector(".look-header .state-pill")).not.toBeNull();
    });

    it("has the Steam icon by default, in the colour of what the players are doing unless that is off", async () => {
        const disc = async (state: string, config: Partial<SteamCardCompactConfig> = {}) => {
            const root = shadow(await card(hass(player("sensor.steam_abc", { state })), { entity: ["sensor.steam_abc"], ...config }));
            return root.querySelector<HTMLElement>(".look-disc");
        };
        for (const layout of ["list", "line"] as const) {
            expect((await disc("online", { layout }))!.querySelector("ha-icon")!.getAttribute("icon")).toBe("mdi:steam");
            expect((await disc("online", { layout }))!.getAttribute("style")).toContain("--steam-online");
            expect((await disc("offline", { layout }))!.getAttribute("style")).toBe("");
            expect((await disc("online", { layout, icon_color: false }))!.getAttribute("style")).toBe("");
            expect(await disc("online", { layout, icon: " " })).toBeNull();
        }
    });

    it("counts the players of the states asked for in its pills, in their states' colours, the others last", async () => {
        const pills = async (config: Partial<SteamCardCompactConfig>, ...players: HassEntity[]) => {
            const root = shadow(await card(hass(...players), { entity: players.map((one) => one.entity_id), ...config }));
            return [...root.querySelectorAll(".look-header .state-pill")].map((node) => [
                node.querySelector(".long")?.textContent,
                node.getAttribute("style"),
            ]);
        };
        const gaming = player("sensor.steam_a", { game: "Factorio" });
        const online = player("sensor.steam_b");
        const away = player("sensor.steam_c", { state: "away" });
        const offline = player("sensor.steam_d", { state: "offline" });
        expect(await pills({}, gaming, online, away, offline)).toEqual([
            ["1 in game", "--pill: var(--steam-ingame)"],
            ["1 online", "--pill: var(--steam-online)"],
        ]);
        expect(await pills({ pill_states: ["others", "away"] }, gaming, online, away, offline)).toEqual([
            ["1 away", "--pill: var(--steam-away)"],
            ["3 in other states", "--pill: var(--steam-offline)"],
        ]);
        expect(await pills({ pills: false }, gaming, online)).toEqual([]);
    });

    it("gives way in its header while the title is cut short: the empty pills go, then the pills' words", async () => {
        const element = await card(hass(player("sensor.steam_a", { game: "Factorio" })), { entity: ["sensor.steam_a"] });
        const text = vi.spyOn(Range.prototype, "getBoundingClientRect").mockReturnValue({ width: 120 } as DOMRect);
        const step = async () => {
            const title = shadow(element).querySelector<HTMLElement>(".look-title")!;
            title.getBoundingClientRect = () => ({ width: 100 }) as DOMRect;
            inside(element).fitRest(haCard(element));
            await element.updateComplete;
            const root = shadow(element);
            return [root.querySelectorAll(".state-pill").length, root.querySelector(".pills")?.classList.contains("short")];
        };
        expect([shadow(element).querySelectorAll(".state-pill").length]).toEqual([2]);
        expect(await step()).toEqual([1, false]);
        expect(await step()).toEqual([1, true]);
        expect(await step()).toEqual([1, true]);
        text.mockRestore();
    });

    it("uses the names the configuration gives", async () => {
        const root = shadow(
            await card(hass(player("sensor.steam_abc")), {
                entity: ["sensor.steam_abc"],
                name_overrides: [{ entity: "sensor.steam_abc", name: "ABC-MAN" }],
            }),
        );
        expect(root.querySelector(".name")?.textContent).toContain("ABC-MAN");
    });

    it("finds every Steam player by itself when asked to", async () => {
        const state = hass(
            player("sensor.steam_abc"),
            player("sensor.steam_def"),
            // A player the integration named after them, and something else entirely.
            player("sensor.pok25", { options: ["offline", "online", "looking_to_trade"] }),
            player("sensor.other"),
        );
        const root = shadow(await card(state, { auto_populate: true }));
        expect(root.querySelectorAll(".player")).toHaveLength(3);
    });

    it("draws the game's picture behind a player in a game, unless it is turned off", async () => {
        const state = hass(player("sensor.steam_abc", { game: "Factorio", game_image_header: "/game.jpg" }));
        expect(
            shadow(await card(state, { entity: ["sensor.steam_abc"] }))
                .querySelector("img.row-picture")
                ?.getAttribute("src"),
        ).toBe("/game.jpg");
        const root = shadow(await card(state, { entity: ["sensor.steam_abc"], game_background: false }));
        expect(root.querySelector("img.row-picture")).toBeNull();
        expect(root.textContent).toContain("Factorio");
    });

    it("draws the game's hero behind a player rather than its header, which has the game's logo in it", async () => {
        const art = (root: ShadowRoot) => root.querySelector("img.row-picture")?.getAttribute("src");
        const withHero = await card(device("abc", "Factorio", { hero: "/hero" }), { entity: ["sensor.steam_abc"] });
        expect(art(shadow(withHero))).toBe("/hero");
        expect(art(shadow(await card(device("abc", "Factorio"), { entity: ["sensor.steam_abc"] })))).toBe("/header");

        shadow(withHero).querySelector("img.row-picture")!.dispatchEvent(new Event("error"));
        await withHero.updateComplete;
        expect(art(shadow(withHero))).toBe("/header");
    });

    it("says how many players are missing, their IDs behind its button, and still lists those that are there", async () => {
        const root = shadow(await card(hass(player("sensor.steam_abc")), { entity: ["sensor.steam_abc", "sensor.steam_gone"] }));
        expect(root.querySelectorAll(".player")).toHaveLength(1);
        expect(root.querySelector(".list .look-message-words")?.textContent).toBe("Player not found");
        expect(root.querySelector(".list .look-ids")?.textContent?.trim()).toBe("sensor.steam_gone");
    });

    it("says when it has no players, and when everyone left is offline and offline players are hidden", async () => {
        const none = shadow(await card(hass(), { auto_populate: true }));
        expect(none.querySelector(".list .look-message-words")?.textContent).toBe("No Steam players");
        const offline = hass(player("sensor.steam_abc", { state: "offline" }));
        const hidden = shadow(await card(offline, { entity: ["sensor.steam_abc"], hide_offline: true }));
        expect(groupsOf(hidden)).toEqual([]);
        expect(hidden.querySelector(".list .look-message-words")?.textContent).toBe("Nobody is online");
    });
});

describe("a group of the list", () => {
    const state = hass(
        player("sensor.steam_a", { game: "Factorio" }),
        player("sensor.steam_b", { state: "offline" }),
        player("sensor.steam_c", { state: "offline" }),
    );
    const list = { entity: ["sensor.steam_a", "sensor.steam_b", "sensor.steam_c"] };
    const panel = (root: ShadowRoot, name: string) =>
        [...root.querySelectorAll<HTMLElement>(".panel")].find((node) => node.querySelector(".group-name")?.textContent === name)!;
    const isOpen = (node: HTMLElement) => node.querySelector(".group-head")?.getAttribute("aria-expanded") === "true";

    it("starts open, unless its state is among the folded ones", async () => {
        const open = shadow(await card(state, list));
        expect(isOpen(panel(open, "Offline"))).toBe(true);
        expect(panel(open, "Offline").querySelector(".folded")).toBeNull();

        const folded = shadow(await card(state, { ...list, folded_groups: ["offline"] }));
        const offline = panel(folded, "Offline");
        expect(isOpen(offline)).toBe(false);
        expect(isOpen(panel(folded, "In game"))).toBe(true);
        // Shut, it shows its players' avatars beside its name, and its players can't be reached.
        expect(offline.querySelectorAll(".folded .mini")).toHaveLength(2);
        expect(offline.querySelector(".fold")?.hasAttribute("inert")).toBe(true);
    });

    it("lets the scrollbar's thumb back when it leaves the page in the middle of a slide", async () => {
        const element = await card(state, list);
        panel(shadow(element), "Offline").querySelector<HTMLElement>(".group-head")!.click();
        await element.updateComplete;
        expect(haCard(element).classList.contains("look-sliding")).toBe(true);
        element.remove();
        document.body.append(element);
        await element.updateComplete;
        expect(haCard(element).classList.contains("look-sliding")).toBe(false);
    });

    it("opens and shuts by its name, until the folded groups are set again", async () => {
        const element = await card(state, list);
        const head = () => panel(shadow(element), "Offline").querySelector<HTMLElement>(".group-head")!;
        head().click();
        await element.updateComplete;
        expect(isOpen(panel(shadow(element), "Offline"))).toBe(false);
        head().click();
        await element.updateComplete;
        expect(isOpen(panel(shadow(element), "Offline"))).toBe(true);

        head().click();
        await element.updateComplete;
        // The same setting again keeps the hand's choice, a new one starts over from it.
        element.setConfig(configOf(list));
        await element.updateComplete;
        expect(isOpen(panel(shadow(element), "Offline"))).toBe(false);
        element.setConfig(configOf({ ...list, folded_groups: ["ingame"] }));
        await element.updateComplete;
        expect(isOpen(panel(shadow(element), "Offline"))).toBe(true);
        expect(isOpen(panel(shadow(element), "In game"))).toBe(false);
    });

    it("leaves the offline players out altogether when they are hidden", async () => {
        const root = shadow(await card(state, { ...list, hide_offline: true }));
        expect(groupsOf(root)).toEqual(["In game"]);
        expect(root.querySelector(".look-header .state-pill .long")?.textContent).toBe("1 in game");
        const counted = shadow(await card(state, { ...list, hide_offline: true, pill_states: ["offline"] }));
        expect(counted.querySelector(".look-header .state-pill .long")?.textContent).toBe("2 offline");
    });
});

describe("the integration's entities", () => {
    it("tell the game, its icon and the level, and how long the game has been played", async () => {
        const since = new Date(Date.now() - 80 * 60_000 - 5_000).toISOString();
        const root = shadow(await card(device("abc", "Factorio", { since }), { entity: ["sensor.steam_abc"] }));
        expect(groupsOf(root)).toEqual(["In game"]);
        expect(root.querySelector(".game-name")?.textContent).toBe("Factorio");
        expect(root.querySelector("img.game-icon")?.getAttribute("src")).toBe("/icon.jpg");
        expect(root.querySelector(".play-time")?.textContent).toBe("· 1 h 20 min");
        expect(root.querySelector(".level")?.textContent?.trim()).toBe("42");
    });

    it("leave out zero minutes from a game played for whole hours", async () => {
        const since = new Date(Date.now() - 2 * 3600_000 - 5_000).toISOString();
        const root = shadow(await card(device("abc", "Factorio", { since }), { entity: ["sensor.steam_abc"] }));
        expect(root.querySelector(".play-time")?.textContent).toBe("· 2 h");
    });

    it("are watched, so the card changes when a game starts", async () => {
        const state = device("abc");
        const element = await card(state, { entity: ["sensor.steam_abc"] });
        expect(groupsOf(shadow(element))).toEqual(["Online"]);

        const playing: HassEntity = { entity_id: "sensor.abc_now_playing", state: "Factorio", attributes: { app_id: "427520" } };
        element.hass = { ...state, states: { ...state.states, [playing.entity_id]: playing } };
        await element.updateComplete;
        expect(groupsOf(shadow(element))).toEqual(["In game"]);
    });

    it("are found again when every player is listed, so a player who goes away goes, and other entities don't redraw the card", async () => {
        const state = hass(player("sensor.steam_abc"), player("sensor.steam_def"));
        const element = await card(state, { auto_populate: true });
        const render = vi.spyOn(element as unknown as { render: () => unknown }, "render");

        const lamp: HassEntity = { entity_id: "light.lamp", state: "on", attributes: {} };
        element.hass = { ...state, states: { ...state.states, [lamp.entity_id]: lamp } };
        await element.updateComplete;
        expect(render).not.toHaveBeenCalled();

        element.hass = { ...state, states: { "sensor.steam_abc": state.states["sensor.steam_abc"] } };
        await element.updateComplete;
        expect([...shadow(element).querySelectorAll(".name")].map((node) => node.textContent?.trim())).toEqual(["abc"]);
    });
});

describe("a player's name", () => {
    it("is the one Home Assistant composes, in the list and sorted by it", async () => {
        const state = hass(player("sensor.steam_abc"), player("sensor.steam_def"));
        state.formatEntityName = (entity) => (entity.entity_id === "sensor.steam_abc" ? "Zed" : "Amy");
        const root = shadow(await card(state, { entity: ["sensor.steam_abc", "sensor.steam_def"] }));
        expect([...root.querySelectorAll(".name")].map((node) => node.textContent?.trim())).toEqual(["Amy", "Zed"]);
    });

    it("is the one Home Assistant composes on one player's own card", async () => {
        const state = { ...hass(player("sensor.steam_abc")), formatEntityName: () => "Composed abc" };
        const root = shadow(await card(state, { entity: "sensor.steam_abc" }));
        expect(root.querySelector(".big .name")?.textContent?.trim()).toBe("Composed abc");
    });
});

describe("one player's own card", () => {
    const stateLine = async (state: HomeAssistant) =>
        shadow(await card(state, { entity: "sensor.steam_abc" }))
            .querySelector(".big .state")
            ?.textContent?.trim();

    it("is drawn for one named player, a row and a half tall", async () => {
        const state = hass(player("sensor.steam_abc", { state: "offline", level: 42, last_online: "2026-09-15T12:00:00Z" }));
        const root = shadow(await card(state, { entity: "sensor.steam_abc" }));
        expect(root.querySelector("ha-card.player-card")?.getAttribute("style")).toBe("height: 88px");
        expect(root.querySelector(".level")?.textContent).toContain("42");
        expect(root.querySelector(".state")?.textContent).toContain("Last seen");
    });

    it("has the play time on its state line, and the game without one under it", async () => {
        const since = new Date(Date.now() - 86 * 60_000 - 5_000).toISOString();
        const root = shadow(await card(device("abc", "Factorio", { since }), { entity: "sensor.steam_abc" }));
        expect(root.querySelector(".big .state")?.textContent?.trim()).toBe("In game · 1 h 26 min");
        expect(root.querySelector(".big .play-time")).toBeNull();
        expect(root.querySelector(".big .game-name")?.textContent).toBe("Factorio");
    });

    it("names the state of a player who is on, without a time Steam doesn't give", async () => {
        expect(await stateLine(hass(player("sensor.steam_abc", { state: "snooze", last_online: "2026-09-15T12:00:00Z" })))).toBe(
            "Snoozing",
        );
    });

    it("says how long ago a player was seen, in a unit that has a translation, and one day rather than one days", async () => {
        const ago = (ms: number) =>
            hass(player("sensor.steam_abc", { state: "offline", last_online: new Date(Date.now() - ms).toISOString() }));
        expect(await stateLine(ago(30_000))).toBe("Last seen 30 s ago");
        expect(await stateLine(ago(30 * 3600_000))).toBe("Last seen 1 day ago");
    });

    it("calls a state Steam doesn't report unavailable, rather than showing a key", async () => {
        expect(await stateLine(hass(player("sensor.steam_abc", { state: "unknown" })))).toBe("Unavailable");
    });

    it("is drawn again in the viewer's new language when it changes", async () => {
        const state = hass(player("sensor.steam_abc", { state: "snooze" }));
        const element = await card(state, { entity: "sensor.steam_abc" });
        element.hass = { ...state, locale: { language: "fi" } };
        await element.updateComplete;
        expect(shadow(element).querySelector(".state")?.textContent?.trim()).toBe("Toimeton");
    });

    it("asks for a player, or says that the one chosen is missing, in every layout", async () => {
        const said = async (config: Partial<SteamCardCompactConfig>) => {
            const root = shadow(await card(hass(), config));
            expect(!!root.querySelector(".look-beside")).toBe(config.layout === "line");
            return [".look-title", ".look-message-words", ".look-ids"].map((part) => root.querySelector(part)?.textContent?.trim());
        };
        const gone = "sensor.steam_gone";
        expect(await said({ layout: "player" })).toEqual([undefined, "Select a player in the card's settings", undefined]);
        expect(await said({})).toEqual(["Steam friends", "Add the players in the card's settings", undefined]);
        expect(await said({ entity: [], layout: "line" })).toEqual([undefined, "Add the players in the card's settings", undefined]);
        expect(await said({ entity: gone })).toEqual([undefined, "Player not found", gone]);
        expect(await said({ entity: gone, layout: "line" })).toEqual([undefined, "Player not found", gone]);
        expect(await said({ entity: [gone, gone] })).toEqual(["Steam friends", "2 players not found", expect.stringContaining(gone)]);
    });

    it("shows a level of three digits, and none for a player who has none", async () => {
        const level = async (values: Partial<HassEntity["attributes"]>) =>
            shadow(await card(hass(player("sensor.steam_abc", values)), { entity: "sensor.steam_abc" }))
                .querySelector(".level")
                ?.textContent?.trim();
        expect(await level({ level: 123 })).toBe("123");
        expect(await level({})).toBeUndefined();
    });
});

describe("the game behind a player's own card", () => {
    it("is its hero picture with its logo, when the integration has them", async () => {
        const root = shadow(await card(device("abc", "Factorio", { hero: "/hero", logo: "/logo" }), { entity: "sensor.steam_abc" }));
        expect(root.querySelector("img.hero")?.getAttribute("src")).toBe("/hero");
        expect(root.querySelector(".shade")).not.toBeNull();
        expect(root.querySelector("img.logo")?.getAttribute("src")).toBe("/logo");
        expect(root.querySelector(".big")?.classList.contains("with-logo")).toBe(true);
    });

    it("is the game's own picture, dimmed, when it has no hero picture", async () => {
        const state = hass(player("sensor.steam_abc", { game: "Factorio", game_image_main: "/main.jpg", game_image_header: "/h.jpg" }));
        const root = shadow(await card(state, { entity: "sensor.steam_abc" }));
        // The sharper of the two pictures the integration gives.
        expect(root.querySelector("img.big-picture")?.getAttribute("src")).toBe("/main.jpg");
        expect(root.querySelector("img.hero")).toBeNull();
    });

    it("falls back to the game's own picture when the hero picture doesn't load", async () => {
        const element = await card(device("abc", "Factorio", { hero: "/hero", logo: "/logo" }), { entity: "sensor.steam_abc" });
        shadow(element).querySelector("img.hero")?.dispatchEvent(new Event("error"));
        await element.updateComplete;
        const root = shadow(element);
        expect(root.querySelector("img.hero")).toBeNull();
        expect(root.querySelector("img.logo")).toBeNull();
        expect(root.querySelector("img.big-picture")?.getAttribute("src")).toBe("/header");
    });

    it("is left out when it is turned off", async () => {
        const root = shadow(
            await card(device("abc", "Factorio", { hero: "/hero" }), { entity: "sensor.steam_abc", game_background: false }),
        );
        expect(root.querySelector("img.hero")).toBeNull();
        expect(root.querySelector("img.big-picture")).toBeNull();
        expect(root.querySelector(".steam-logo")).toBeNull();
    });
});

describe("the Steam logo behind a player in no game", () => {
    /**
     * The card `width` wide, the name's text `name` and the longest wording of the state line `longest` px wide. The
     * texts start at 88 px and keep 12 px from the logo, whose word mark is 209 px wide and 12 px from the edge.
     */
    async function logoAt(width: number, name: number, longest: number): Promise<Element> {
        const element = await card(hass(player("sensor.steam_abc")), { entity: "sensor.steam_abc" });
        const box = haCard(element);
        Object.defineProperty(box, "clientWidth", { value: width, configurable: true });
        vi.spyOn(Range.prototype, "getBoundingClientRect").mockReturnValue({ width: name } as DOMRect);
        const wordings = [...box.querySelectorAll<HTMLElement>(".wordings > span")];
        wordings.forEach((span, index) => Object.defineProperty(span, "offsetWidth", { value: index === 3 ? longest : 20 }));
        inside(element).fitLogo(box);
        await element.updateComplete;
        return shadow(element).querySelector(".steam-logo")!;
    }

    it("is the word mark where it clears the name and every wording of the state line", async () => {
        const logo = await logoAt(500, 60, 110);
        expect(logo.classList.contains("mark")).toBe(false);
        expect(logo.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 467 143");
    });

    it("is the mark alone where it doesn't, whether the name or a wording is in the way", async () => {
        for (const logo of [await logoAt(400, 60, 110), await logoAt(500, 190, 110)]) {
            expect(logo.classList.contains("mark")).toBe(true);
            expect(logo.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 143 143");
        }
    });

    it("measures every wording the state line can have, so it doesn't change with the player's state", async () => {
        const root = shadow(await card(hass(player("sensor.steam_abc")), { entity: "sensor.steam_abc" }));
        const wordings = [...root.querySelectorAll(".wordings > span")].map((span) => span.textContent);
        expect(wordings).toContain("Looking to trade");
        expect(wordings).toContain("Last seen 99 weeks ago");
        expect(wordings).not.toContain("In game");
    });
});

describe("a player's line", () => {
    const line = { entity: "sensor.steam_abc", layout: "line" } as Partial<SteamCardCompactConfig>;

    it("has the avatar without its level, the name, and the game with its time at the end", async () => {
        const since = new Date(Date.now() - 20 * 60_000 - 5_000).toISOString();
        const root = shadow(await card(device("abc", "Factorio", { since }), line));
        expect(root.querySelector("ha-card.look-line.player-line")).not.toBeNull();
        expect(root.querySelector(".avatar")).not.toBeNull();
        expect(root.querySelector(".level")).toBeNull();
        expect(root.querySelector(".look-line-main")?.textContent).toBe("abc");
        expect(root.querySelector(".line-rest .game-name")?.textContent).toBe("Factorio");
        expect(root.querySelector(".line-rest .play-time")?.textContent).toBe("· 20 min");
    });

    it("says the state, or when the player was last seen, where there is no game", async () => {
        const seen = new Date(Date.now() - 5 * 60_000 - 5_000).toISOString();
        const root = shadow(await card(hass(player("sensor.steam_abc", { state: "offline", last_online: seen })), line));
        expect(root.querySelector(".line-rest .says")?.textContent).toBe("Last seen 5 min ago");
    });
});

describe("the list's line", () => {
    const names = ["a", "b", "c", "d"];
    const crowd = (games: string[]) =>
        merge(
            ...names.map((name, index) =>
                device(name, games[index], {
                    capsule: games[index] ? `/capsule-${name}` : undefined,
                    state: games[index] ? "online" : "offline",
                }),
            ),
        );
    const line = { entity: names.map((name) => `sensor.steam_${name}`), layout: "line", title: "CS" } as Partial<SteamCardCompactConfig>;
    const rest = (root: ShadowRoot) => root.querySelector<HTMLElement>(".line-rest")!;

    it("counts the players in its pills, the empty ones too, and has no avatars where nobody is in a game", async () => {
        const root = shadow(await card(crowd([]), line));
        expect(root.querySelector(".look-line-main")?.textContent).toBe("CS");
        expect(rest(root).tagName).toBe("SPAN");
        expect([...rest(root).querySelectorAll(".state-pill .long")].map((node) => node.textContent)).toEqual(["0 in game", "0 online"]);
        expect(root.querySelector(".strip")).toBeNull();
        expect(root.querySelector(".look-disc")?.getAttribute("style")).toBe("");
        expect(root.querySelector(".look-disc ha-icon")?.getAttribute("icon")).toBe("mdi:steam");
    });

    it("shows the players of the states asked for as avatars, those in a game first on their game's portrait", async () => {
        const avatars = async (config: Partial<SteamCardCompactConfig>) =>
            [
                ...shadow(await card(crowd([undefined!, "Factorio", undefined!, "Doom"]), { ...line, ...config })).querySelectorAll(
                    ".strip",
                ),
            ].map((strip) => [strip.className, strip.querySelector("img.capsule")?.getAttribute("src"), strip.getAttribute("style")]);
        expect(await avatars({})).toEqual([
            ["strip ingame", "/capsule-b", "--face: var(--steam-ingame)"],
            ["strip ingame", "/capsule-d", "--face: var(--steam-ingame)"],
        ]);
        expect((await avatars({ avatar_states: ["offline", "ingame"] })).map(([name]) => name)).toEqual([
            "strip ingame",
            "strip ingame",
            "strip offline",
            "strip offline",
        ]);
        expect(await avatars({ avatar_states: [] })).toEqual([]);
    });

    it("gives way where it doesn't fit: the empty pills, then the pills' words, then the last avatars become a count", async () => {
        const element = await card(crowd(["Factorio", "Factorio", "Factorio"]), line);
        const at = async (stage: number) => {
            inside(element).fitStage = stage;
            await element.updateComplete;
            const root = shadow(element);
            return [
                root.querySelectorAll(".state-pill").length,
                root.querySelector(".pills")?.classList.contains("short"),
                root.querySelectorAll(".strip").length,
                root.querySelector(".more")?.textContent,
            ];
        };
        expect(await at(0)).toEqual([2, false, 3, undefined]);
        expect(await at(1)).toEqual([1, false, 3, undefined]);
        expect(await at(2)).toEqual([1, true, 3, undefined]);
        expect(await at(3)).toEqual([1, true, 2, "+1"]);
        expect(await at(5)).toEqual([1, true, 0, "+3"]);
    });

    it("steps on while its title is cut short, and starts over when anything it measures changes", async () => {
        const element = await card(crowd(["Factorio", "Doom"]), line);
        const box = haCard(element);
        let width = 300;
        Object.defineProperty(box, "clientWidth", { configurable: true, get: () => width });
        const text = vi.spyOn(Range.prototype, "getBoundingClientRect").mockReturnValue({ width: 120 } as DOMRect);
        const fit = async (room: number) => {
            shadow(element).querySelector<HTMLElement>(".look-line-main")!.getBoundingClientRect = () => ({ width: room }) as DOMRect;
            shadow(element).querySelector<HTMLElement>(".line-rest")!.getBoundingClientRect = () => ({ left: 200, right: 280 }) as DOMRect;
            haCard(element).getBoundingClientRect = () => ({ left: 0, right: 300 }) as DOMRect;
            inside(element).fitRest(haCard(element));
            await element.updateComplete;
            return inside(element).fitStage;
        };
        const cramped = async () => {
            inside(element).fitStage = 2;
            await fit(100);
            await fit(100);
        };
        expect(await fit(100)).toBe(1);
        expect(await fit(120)).toBe(1);

        await cramped();
        element.hass = crowd(["Factorio", undefined!, "Doom"]);
        await element.updateComplete;
        expect(await fit(120)).toBe(0);

        await cramped();
        width = 320;
        expect(await fit(120)).toBe(0);

        await cramped();
        element.setConfig(configOf({ ...line, title: "Mates" }));
        await element.updateComplete;
        Object.defineProperty(haCard(element), "clientWidth", { configurable: true, get: () => width });
        expect(await fit(120)).toBe(0);

        await cramped();
        element.setConfig(configOf({ ...line, title: "Mates", icon: "" }));
        await element.updateComplete;
        Object.defineProperty(haCard(element), "clientWidth", { configurable: true, get: () => width });
        expect(await fit(120)).toBe(0);
        text.mockRestore();
    });

    it("gives way without a title too, while its pills and avatars run past the end of the line", async () => {
        const element = await card(crowd(["Factorio", "Doom", "Quake"]), { ...line, title: " " });
        const box = (left: number, right: number) => () => ({ left, right, width: right - left }) as DOMRect;
        const fit = async (room: number) => {
            const rest = shadow(element).querySelector<HTMLElement>(".list-line .line-rest")!;
            rest.getBoundingClientRect = box(12, 200);
            haCard(element).getBoundingClientRect = box(0, room + 12);
            inside(element).fitRest(haCard(element));
            await element.updateComplete;
            return inside(element).fitStage;
        };
        expect(await fit(150)).toBe(1);
        expect(await fit(150)).toBe(2);
        expect(await fit(199)).toBe(3);
        expect(await fit(200)).toBe(3);
    });

    it("moves every avatar into its count at the most, and steps no further", async () => {
        const element = await card(crowd(["Factorio", "Doom", "Quake"]), line);
        const text = vi.spyOn(Range.prototype, "getBoundingClientRect").mockReturnValue({ width: 120 } as DOMRect);
        for (let step = 0; step < 8; step++) {
            shadow(element).querySelector<HTMLElement>(".look-line-main")!.getBoundingClientRect = () => ({ width: 50 }) as DOMRect;
            inside(element).fitRest(haCard(element));
            await element.updateComplete;
        }
        expect(inside(element).fitStage).toBe(5);
        expect(shadow(element).querySelectorAll(".strip")).toHaveLength(0);
        expect(shadow(element).querySelector(".more")?.textContent).toBe("+3");
        text.mockRestore();
    });

    it("fits without waiting for a frame when a player comes online, so no step on the way is drawn", async () => {
        const frames = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(0);
        vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(400);
        // Each avatar is 40 px wide, and the line has room for two of them.
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
            const rest = this.matches(".line-rest");
            const left = rest ? 100 - 40 * this.querySelectorAll(".strip").length : 0;
            return { left, right: rest ? 100 : 120 } as DOMRect;
        });
        const element = await card(crowd(["Factorio", "Doom"]), { ...line, title: " " });
        const settled = async () => {
            while (!(await element.updateComplete));
            return [shadow(element).querySelectorAll(".strip").length, shadow(element).querySelector(".more")?.textContent];
        };
        expect(await settled()).toEqual([2, undefined]);
        element.hass = crowd(["Factorio", "Doom", "Quake", "Portal"]);
        expect(await settled()).toEqual([2, "+2"]);
        expect(frames).not.toHaveBeenCalled();
    });

    it("lists in its popup every player it shows, with what Steam says of those in no game", async () => {
        const element = await card(crowd(["Factorio"]), { ...line, avatar_states: ["ingame", "offline"] });
        const blocks = [...shadow(element).querySelectorAll(".tip .tip-block")];
        expect(blocks).toHaveLength(4);
        expect(blocks[0].querySelector(".game-name")?.textContent).toBe("Factorio");
        expect(blocks.slice(1).map((block) => block.querySelector(".tip-state")?.textContent)).toEqual(["Offline", "Offline", "Offline"]);
    });

    it("lists who plays what in a popup that a hover shows and a click pins, until a click elsewhere", async () => {
        const since = new Date(Date.now() - 48 * 60_000 - 5_000).toISOString();
        const state = merge(device("a", "Factorio", { since }), device("b", "Doom", { since }));
        const element = await card(state, { ...line, entity: ["sensor.steam_a", "sensor.steam_b"] });
        const tip = () => shadow(element).querySelector<HTMLElement>(".tip")!;
        const target = () => rest(shadow(element));
        expect(tip().hidden).toBe(true);

        target().dispatchEvent(new PointerEvent("pointerenter"));
        await element.updateComplete;
        expect(tip().hidden).toBe(false);
        expect([...tip().querySelectorAll(".tip-title")].map((title) => title.textContent?.trim())).toEqual(["a", "b"]);
        expect(tip().querySelector(".play-time")?.textContent).toBe("· 48 min");
        target().dispatchEvent(new PointerEvent("pointerleave"));
        await element.updateComplete;
        expect(tip().hidden).toBe(true);

        target().click();
        await element.updateComplete;
        target().dispatchEvent(new PointerEvent("pointerleave"));
        await element.updateComplete;
        expect(tip().classList.contains("pinned")).toBe(true);
        expect(target().getAttribute("aria-expanded")).toBe("true");
        document.body.click();
        await element.updateComplete;
        expect(tip().hidden).toBe(true);
    });

    it("keeps its popup inside the window, opening it over the line where there is more room there", async () => {
        const element = await card(crowd(["Factorio"]), { ...line, avatar_states: ["ingame", "offline"] });
        rest(shadow(element)).dispatchEvent(new PointerEvent("pointerenter"));
        await element.updateComplete;
        const tip = shadow(element).querySelector<HTMLElement>(".tip")!;
        const players = tip.querySelector<HTMLElement>(".tip-in")!;
        // A window 800 px high, the line from 600 to 656, and players 1000 px tall in a box of 18 px of padding and border.
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        haCard(element).getBoundingClientRect = () => ({ top: 600, bottom: 656 }) as DOMRect;
        Object.defineProperty(tip, "offsetHeight", { value: 218, configurable: true });
        Object.defineProperty(players, "clientHeight", { value: 200, configurable: true });
        Object.defineProperty(players, "scrollHeight", { value: 1000, configurable: true });
        inside(element).placeTip(haCard(element));
        await element.updateComplete;
        // Over the line: 600 less the 6 px gap and 8 px from the window's edge, less the box's 18.
        expect(tip.classList.contains("above")).toBe(true);
        expect(players.style.maxHeight).toBe("568px");
        // A line near the top opens it under the line, in the room there: 800 less 156, 6 and 8, less 18.
        haCard(element).getBoundingClientRect = () => ({ top: 100, bottom: 156 }) as DOMRect;
        inside(element).placeTip(haCard(element));
        await element.updateComplete;
        expect(tip.classList.contains("above")).toBe(false);
        expect(players.style.maxHeight).toBe("612px");
    });

    it("shuts a pinned popup when the card is taken off the page, as moving it in the dashboard does", async () => {
        const element = await card(merge(device("a", "Factorio"), device("b", "Doom")), {
            ...line,
            entity: ["sensor.steam_a", "sensor.steam_b"],
        });
        rest(shadow(element)).click();
        await element.updateComplete;
        element.remove();
        document.body.append(element);
        await element.updateComplete;
        expect(shadow(element).querySelector<HTMLElement>(".tip")!.hidden).toBe(true);
    });

    it("has no player to tap", async () => {
        const root = shadow(await card(crowd(["Factorio"]), line));
        expect(root.querySelector(".cover")).toBeNull();
    });
});

describe("the game", () => {
    it("links to its page in the store, in a new tab", async () => {
        const state = hass(player("sensor.steam_abc", { game: "Factorio", game_id: "427520", game_icon: "/icon.jpg" }));
        const link = shadow(await card(state, { entity: ["sensor.steam_abc"] })).querySelector("a.game-name") as HTMLAnchorElement;
        expect(link.getAttribute("href")).toBe("https://store.steampowered.com/app/427520");
        expect(link.getAttribute("target")).toBe("_blank");
    });

    it("is plain text when the game has no id", async () => {
        const root = shadow(await card(hass(player("sensor.steam_abc", { game: "Factorio" })), { entity: ["sensor.steam_abc"] }));
        expect(root.querySelector("a.game-name")).toBeNull();
        expect(root.querySelector(".game-name")?.textContent).toBe("Factorio");
    });

    it("drops its play time where its name would be cut short, and has it back where it fits", async () => {
        const since = new Date(Date.now() - 20 * 60_000).toISOString();
        const element = await card(device("abc", "Factorio", { since }), { entity: ["sensor.steam_abc"] });
        const line = shadow(element).querySelector<HTMLElement>(".game.timed")!;
        const name = line.querySelector<HTMLElement>(".game-name")!;
        Object.defineProperty(name, "clientWidth", { value: 60, configurable: true });
        Object.defineProperty(name, "scrollWidth", { value: 61, configurable: true });
        inside(element).fitGames();
        expect(line.classList.contains("no-time")).toBe(true);
        Object.defineProperty(name, "scrollWidth", { value: 60, configurable: true });
        inside(element).fitGames();
        expect(line.classList.contains("no-time")).toBe(false);
    });
});

describe("tapping a player", () => {
    const two = { entity: ["sensor.steam_abc", "sensor.steam_def"] };

    it("opens the details of the one tapped among several, whatever the standard actions say", async () => {
        const state = hass(player("sensor.steam_abc"), player("sensor.steam_def"));
        const element = await card(state, { ...two, tap_action: { action: "none" } });
        const opened: string[] = [];
        element.addEventListener("hass-more-info", (event) => opened.push((event as CustomEvent).detail.entityId));
        const second = shadow(element).querySelectorAll<HTMLButtonElement>(".player .cover")[1];

        expect(second.tagName).toBe("BUTTON");
        expect(second.getAttribute("aria-label")).toBe("def");
        second.click();
        expect(opened).toEqual(["sensor.steam_def"]);
    });

    it("links to the player's page on Steam when asked to, and opens the details of one without a page", async () => {
        const state = merge(device("abc"), device("def"));
        state.devices = { abc: { configuration_url: "https://steamcommunity.com/id/example/" }, def: { configuration_url: null } };
        const element = await card(state, { ...two, tap: "profile" });
        const opened: string[] = [];
        element.addEventListener("hass-more-info", (event) => opened.push((event as CustomEvent).detail.entityId));
        const [abc, def] = shadow(element).querySelectorAll<HTMLElement>(".player .cover");
        expect(abc.tagName).toBe("A");
        expect(abc.getAttribute("href")).toBe("https://steamcommunity.com/id/example/");
        def.click();
        expect(opened).toEqual(["sensor.steam_def"]);

        // An address that comes later is taken up, though no player's state changes.
        element.hass = { ...state, devices: { ...state.devices, def: { configuration_url: "https://steamcommunity.com/id/other/" } } };
        Object.assign(element, { observed: haCard(element) });
        await element.updateComplete;
        expect(shadow(element).querySelectorAll(".player .cover")[1].getAttribute("href")).toBe("https://steamcommunity.com/id/other/");
    });

    it("hands Home Assistant a single player as the entity, more-info by default", async () => {
        const element = await card(hass(player("sensor.steam_abc")), { entity: ["sensor.steam_abc"] });
        const fired = actionsOf(element);
        shadow(element).querySelector<HTMLElement>(".cover")!.click();
        expect(fired).toEqual([
            {
                config: { entity: "sensor.steam_abc", tap_action: undefined, hold_action: undefined, double_tap_action: undefined },
                action: "tap",
            },
        ]);
    });

    it("passes the configured actions along, on a player's own card and line too", async () => {
        const tap = { action: "navigate", navigation_path: "/steam" };
        for (const layout of ["auto", "line"] as const) {
            const element = await card(hass(player("sensor.steam_abc")), { entity: "sensor.steam_abc", layout, tap_action: tap });
            const fired = actionsOf(element);
            shadow(element).querySelector<HTMLElement>(".cover")?.click();
            expect(fired[0].config.tap_action).toEqual(tap);
        }
    });

    it("doesn't take a right-click held down for a hold", async () => {
        vi.useFakeTimers();
        try {
            const element = await card(hass(player("sensor.steam_abc")), { entity: "sensor.steam_abc", hold_action: { action: "toggle" } });
            const fired = actionsOf(element);
            const cover = shadow(element).querySelector(".cover") as HTMLElement;
            cover.dispatchEvent(new PointerEvent("pointerdown", { button: 2, bubbles: true }));
            vi.advanceTimersByTime(600);
            expect(fired).toHaveLength(0);
            cover.dispatchEvent(new PointerEvent("pointerdown", { button: 0, bubbles: true }));
            vi.advanceTimersByTime(600);
            expect(fired.map((item) => item.action)).toEqual(["hold"]);
        } finally {
            vi.useRealTimers();
        }
    });

    it("isn't offered when a tap does nothing", async () => {
        const root = shadow(await card(hass(player("sensor.steam_abc")), { entity: "sensor.steam_abc", tap_action: { action: "none" } }));
        expect(root.querySelector(".cover")).toBeNull();
    });
});

describe("the size", () => {
    const one = hass(player("sensor.steam_abc"));
    const options = async (config: Partial<SteamCardCompactConfig>) => (await card(one, config)).getGridOptions();

    it("is a row and a half for one player's own card, a row for a line, and at least three rows for the list", async () => {
        expect(await options({ entity: "sensor.steam_abc" })).toEqual({
            columns: 12,
            min_columns: 6,
            max_columns: 12,
            rows: "auto",
            min_rows: 2,
            max_rows: 2,
        });
        const line = { columns: 12, min_columns: 6, max_columns: 12, rows: 1, min_rows: 1, max_rows: 1 };
        expect(await options({ entity: "sensor.steam_abc", layout: "line" })).toEqual(line);
        expect(await options({ entity: ["sensor.steam_abc"], layout: "line" })).toEqual(line);
        expect(await options({ entity: ["sensor.steam_abc"] })).toEqual({ columns: 12, min_columns: 6, max_columns: 12, min_rows: 3 });
        expect(await options({ entity: ["sensor.steam_abc"], rows: 5 })).toMatchObject({ min_rows: 3, rows: 5 });
    });

    it("is a list for one player given as a list, or when the list is asked for", async () => {
        expect(shadow(await card(one, { entity: ["sensor.steam_abc"] })).querySelector(".panel .player")).not.toBeNull();
        const root = shadow(await card(one, { entity: "sensor.steam_abc", layout: "list" }));
        expect(root.querySelector(".panel .player")).not.toBeNull();
        expect(shadow(await card(one, { auto_populate: true })).querySelector(".panel")).not.toBeNull();
    });

    it("tells a masonry view its height in rows of 50 px", async () => {
        expect((await card(one, { entity: "sensor.steam_abc" })).getCardSize()).toBe(2);
        expect((await card(one, { entity: "sensor.steam_abc", layout: "line" })).getCardSize()).toBe(1);
        // Eight rows of the list by default and two for the rest, 696 px on a sections view's whole rows.
        expect((await card(one, { entity: ["sensor.steam_abc"] })).getCardSize()).toBe(14);
    });
});

describe("filling the rows of a sections view", () => {
    const two = hass(player("sensor.steam_abc"), player("sensor.steam_def"));
    const list = { entity: ["sensor.steam_abc", "sensor.steam_def"] };

    /** The list starts 60 px from the card's top and its content is `tall`, over 16 px of padding and a 1 px border. */
    function laidOut(element: SteamCardCompact, tall: number, shown = tall): HTMLElement {
        const box = haCard(element);
        const scroller = box.querySelector<HTMLElement>(".list")!;
        box.getBoundingClientRect = () => ({ top: 0 }) as DOMRect;
        scroller.getBoundingClientRect = () => ({ top: 60, height: shown }) as DOMRect;
        Object.defineProperty(scroller, "scrollHeight", { value: tall, configurable: true });
        Object.defineProperty(scroller, "clientHeight", { value: shown, configurable: true });
        vi.spyOn(window, "getComputedStyle").mockImplementation(
            (target) => (target === box ? { paddingBottom: "16px", borderBottomWidth: "1px" } : {}) as unknown as CSSStyleDeclaration,
        );
        return box;
    }

    it("ends the card on a whole row, the list showing all of a short content", async () => {
        const element = await card(two, list, "grid");
        const box = laidOut(element, 100);
        inside(element).fillRows(box);
        expect(box.style.minHeight).toBe("184px");
        expect(box.querySelector<HTMLElement>(".list")!.style.maxHeight).toBe("");
    });

    it("gives a list past its eight rows what the last whole row leaves, and scrolls it", async () => {
        const element = await card(two, list, "grid");
        const box = laidOut(element, 900, 512);
        inside(element).fillRows(box);
        // 77 px around the list and its 512: ten rows are 632 px, so the list gets 555.
        expect(box.style.minHeight).toBe("632px");
        expect(box.querySelector<HTMLElement>(".list")!.style.maxHeight).toBe("555px");
    });

    it("gives a problem in the list's place the list's least rows, and only in a sections view that doesn't hold it", async () => {
        const height = async (config: Partial<SteamCardCompactConfig>, layout?: string) => {
            const element = await card(hass(), config, layout);
            haCard(element).style.minHeight = "1px";
            inside(element).fillRows(haCard(element));
            return haCard(element).style.minHeight;
        };
        for (const config of [{ entity: [] }, { entity: ["sensor.steam_gone"] }]) {
            expect(await height(config, "grid")).toBe("184px");
            expect(await height(config)).toBe("");
            expect(await height({ ...config, grid_options: { rows: 5 } }, "grid")).toBe("");
        }
    });

    it("leaves a card that is held, or not in a sections view, alone", async () => {
        for (const element of [await card(two, { ...list, grid_options: { rows: 5 } }, "grid"), await card(two, list)]) {
            const box = laidOut(element, 100);
            inside(element).fillRows(box);
            expect(box.style.minHeight).toBe("");
        }
    });

    it("holds the list to a height in its style while held, and to its rows while following", async () => {
        const held = haCard(await card(two, { ...list, grid_options: { rows: 5 } }, "grid"));
        expect(held.classList.contains("held")).toBe(true);
        const follows = haCard(await card(two, { ...list, list_rows: 3 }, "grid"));
        expect(follows.classList.contains("follows")).toBe(true);
        expect(follows.getAttribute("style")).toBe("--steam-list: 192px");
    });
});

describe("the configuration", () => {
    const element = () => document.createElement("steam-card-compact") as SteamCardCompact;

    it("refuses a tap it doesn't have and a colour switch that is no switch", () => {
        expect(() => element().setConfig(configOf({ auto_populate: true, tap: "github" }))).toThrow("Invalid configuration");
        expect(() => element().setConfig(configOf({ auto_populate: true, icon_color: "yes" }))).toThrow("Invalid configuration");
    });

    it("refuses a layout it doesn't have", () => {
        expect(() => element().setConfig(configOf({ auto_populate: true, layout: "grid" }))).toThrow("Invalid configuration");
    });

    it.each([
        { entity: 5 },
        { entity: { id: "sensor.steam_abc" } },
        { entity: ["sensor.steam_abc", 5] },
        { entity: "sensor.steam_abc", name_overrides: { name: "A" } },
    ])("refuses players or names of the wrong kind, %j", (config) => {
        expect(() => element().setConfig(configOf(config))).toThrow("Invalid configuration");
    });

    it("names the options of the old sizing that are gone", () => {
        expect(() => element().setConfig(configOf({ entity: "sensor.steam_abc", row_step: "half", max_height: 300 }))).toThrow(
            /^These options are no longer in use, max_height, row_step\./,
        );
    });

    it("refuses the list fewer rows than its least, and not one player's own card", () => {
        const error = translate(browserLanguage(), "common.invalid_rows").replace("{min}", "3");
        expect(() => element().setConfig(configOf({ entity: ["sensor.steam_abc"], rows: 2 }))).toThrow(error);
        expect(() => element().setConfig(configOf({ entity: "sensor.steam_abc", rows: 2 }))).not.toThrow();
    });

    it("offers the players of the picker's Home Assistant, by the registry", () => {
        // A player whose sensor isn't called steam_ anything, which only the registry tells apart.
        const state = merge(device("abc"), device("def"));
        const renamed = { ...state.states["sensor.steam_def"], entity_id: "sensor.def" } as HassEntity;
        state.states = { ...state.states, "sensor.def": renamed };
        delete state.states["sensor.steam_def"];
        state.entities = { ...state.entities, "sensor.def": { ...state.entities!["sensor.steam_def"]!, entity_id: "sensor.def" } };
        delete state.entities["sensor.steam_def"];
        const stub = (customElements.get("steam-card-compact") as unknown as typeof SteamCardCompact).getStubConfig(state);
        expect(stub).toEqual({ entity: ["sensor.def", "sensor.steam_abc"] });
    });
});

describe("a text cut short", () => {
    const game = "Warhammer 40,000: Space Marine 2 – Ultra Edition";

    it.each<[string, () => HomeAssistant, Partial<SteamCardCompactConfig>, string, string]>([
        [
            "the list's title",
            () => hass(player("sensor.steam_abc")),
            { entity: ["sensor.steam_abc"], title: "Steam tonight" },
            ".look-title",
            "Steam tonight",
        ],
        ["a player's name", () => hass(player("sensor.steam_abc")), { entity: "sensor.steam_abc" }, ".name", "abc"],
        ["a game", () => device("abc", game), { entity: ["sensor.steam_abc"] }, ".game-name", game],
        ["the state line", () => hass(player("sensor.steam_abc", { state: "busy" })), { entity: "sensor.steam_abc" }, ".state", "Busy"],
    ])("carries its whole text as a tooltip: %s", async (_name, state, config, selector, text) => {
        const root = shadow(await card(state(), config));
        expect(root.querySelector(selector)?.getAttribute("title")).toBe(text);
    });

    // happy-dom lays nothing out, so the rule itself is read from the card's styles: each text on one line, cut short.
    it.each([".name", ".seen", ".state", ".says", ".game-name"])("keeps %s to one line with an ellipsis", (part) => {
        const styles = [(customElements.get("steam-card-compact") as unknown as { styles: unknown }).styles].flat(Infinity);
        const css = styles
            .map((style) => (style as { cssText: string }).cssText)
            .join("\n")
            .replace(/\/\*[\s\S]*?\*\//g, "");
        const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
            .filter(([, selectors]) => selectors.split(",").some((selector) => selector.trim() === part))
            .map(([, , body]) => body)
            .join(";");
        expect(rules).toMatch(/overflow:\s*hidden/);
        expect(rules).toMatch(/text-overflow:\s*ellipsis/);
        // A game's name is on a line of its own that doesn't wrap.
        expect(part === ".game-name" || /white-space:\s*nowrap/.test(rules)).toBe(true);
    });
});

describe("the list's rhythm", () => {
    // happy-dom lays nothing out, so the sizes are read from the card's styles and added up as a browser would.
    function rule(selector: string, property: string): number {
        const styles = [(customElements.get("steam-card-compact") as unknown as { styles: unknown }).styles].flat(Infinity);
        const css = styles
            .map((style) => (style as { cssText: string }).cssText)
            .join("\n")
            .replace(/\/\*[\s\S]*?\*\//g, "");
        const bodies = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
            .filter(([, selectors]) => selectors.split(",").some((one) => one.trim() === selector))
            .map(([, , body]) => body);
        const values = bodies.flatMap((body) =>
            [...body.matchAll(new RegExp(`(?:^|;|\\s)${property}:\\s*(\\d+)px`, "g"))].map((match) => Number(match[1])),
        );
        if (values.length === 0) {
            throw new Error(`no ${property} for ${selector}`);
        }
        return values.at(-1)!;
    }

    it("grows by 64 px, a sections view's row and its gap, for each row of players and each group", () => {
        const player = rule(".avatar", "height") + 2 * rule(".player", "padding");
        const group = 2 * rule(".panel", "padding") + rule(".group-head", "height") + rule(".players", "padding-top");
        expect(player + rule(".players", "gap")).toBe(64);
        // A group's last row of players has no grid gap after it, which counting every row as 64 px takes from the group.
        expect(group - rule(".players", "gap") + rule(".list", "gap")).toBe(64);
    });

    it("ends a card with a header on a row's edge, at either padding", () => {
        // A list of m rows and groups is 64m less the gap after its last group. The card's border is 1 px on each side.
        const list = -rule(".list", "gap");
        const header = rule(".look-header", "height");
        for (const [padding, room] of [
            [rule("ha-card", "padding"), rule(".look-header + .list", "margin-top")],
            [rule("ha-card.narrow", "padding"), rule("ha-card.narrow .look-header + .list", "margin-top")],
        ]) {
            const card = 2 + 2 * padding + header + room + list;
            expect((card + 8) % 64).toBe(0);
        }
    });
});
