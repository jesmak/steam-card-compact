/**
 * A dashboard card for Home Assistant's Steam integration: who is in a game and for how long, who is online, and how long
 * ago the rest were last seen. Several players are a list of groups by what they are doing. One player can have a card
 * of their own with their game's picture and logo behind them, and either can be a single line.
 */
import { LitElement, html, nothing } from "lit";
import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { GestureDetector, isTappable } from "./actions";
import type { Gesture } from "./actions";
import {
    CARD_VERSION,
    DEFAULT_AVATAR_STATES,
    DEFAULT_LIST_ROWS,
    DEFAULT_PILL_STATES,
    DEFAULT_TAP,
    LAYOUTS,
    LIST_MIN_ROWS,
    OTHERS,
    STATE_ICONS,
    STATUSES,
    STORE_URL,
    TAPS,
    iconOf,
    kindOf,
    ofOne,
} from "./const";
import type { Kind } from "./const";
import "./editor";
import { ScrollFade, fadeStyles } from "./fade";
import {
    avatarUrl,
    deviceEntityIds,
    displayName,
    elapsed,
    groupByStatus,
    inGame,
    pillCounts,
    playTime,
    playersIn,
    profileUrl,
    readPlayer,
    sortByName,
    statusOf,
    steamPlayers,
} from "./friends";
import type { Player } from "./friends";
import type { HassEntity, HomeAssistant } from "./hass";
import {
    cardSize,
    filledHeights,
    gridRows,
    heightStyle,
    listHeight,
    removedOptions,
    rowsHeight,
    validHeight,
    validListRows,
    validRows,
} from "./list-size";
import { browserLanguage, languageOf, translate } from "./localize/localize";
import { idsInfo, lookHeader, lookLine, lookMessage, lookScroll, markBar, nothingToShow, problem } from "./look";
import { STEAM_LOGO, STEAM_MARK } from "./logo";
import { cardStyles } from "./styles";
import type { SteamCardCompactConfig } from "./types";

console.info(
    `%c  STEAM-CARD-COMPACT \n%c  ${CARD_VERSION}   `,
    "color: orange; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray",
);

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

const registry = window as unknown as { customCards?: CardRegistration[] };
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
    type: "steam-card-compact",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/steam-card-compact",
    preview: true,
});

/** Under this width the card's padding is 12 px, as the look has it. */
const NARROW_PX = 400;

/** Room for a measure read in fractions of a pixel, smaller than the 1/64 px a browser lays out in. */
const SLACK_PX = 0.01;

/** One player's own card: a row and a half of a sections view, which two of them one under the other fill as three. */
const PLAYER_PX = 88;

/** The Steam logo behind a player in no game is as tall as the avatar, 64 px, and its word mark 467 by 143. */
const LOGO_WORD_PX = (64 * 467) / 143;
/**
 * The room around the avatar on a player's own card, inside its 1 px border: as much at the left as above and below the
 * 64 px avatar in its 88 px, so the avatar is 12 px from the card's outer edge on three sides.
 */
const PLAYER_PAD_PX = (PLAYER_PX - 2 - 64) / 2;
/** Where the player's texts start on their own card: the padding, the avatar and the gap after it. */
const TEXT_START_PX = PLAYER_PAD_PX + 64 + 12;
/** The logo's distance from the card's edge, and the least it keeps from the texts. */
const LOGO_EDGE_PX = PLAYER_PAD_PX;
const LOGO_GAP_PX = 12;

/** How many avatars a folded group shows beside its name. */
const FOLDED_AVATARS = 5;

/** How far the popup keeps from the card. */
const TIP_GAP_PX = 6;
/** How far the popup keeps from the window's edge. */
const TIP_EDGE_PX = 8;
/** The least the popup's players are given, a player and a half, however little room the window has. */
const TIP_LEAST_PX = 56;

/** A state's colour: the two looking states share one, and a player in no known state, or among the others, is grey. */
function colourOf(state: string): string {
    const name = state.startsWith("looking") ? "looking" : state === "unavailable" || state === OTHERS ? "offline" : state;
    return `var(--steam-${name})`;
}

const px = (value: string | undefined): number => Number.parseFloat(value ?? "") || 0;

/** How much taller the list gets once its groups have slid open or shut: nothing while none is sliding. */
function slideLeft(part: HTMLElement): number {
    return [...part.querySelectorAll<HTMLElement>(".fold")].reduce((sum, fold) => {
        const full = fold.classList.contains("open") ? (fold.firstElementChild?.scrollHeight ?? 0) : 0;
        return sum + full - fold.getBoundingClientRect().height;
    }, 0);
}

/** The list's line's tone, and what a screen reader hears of it: who is in a game, or else who is online. */
interface Summary {
    text: string;
    tone: "ingame" | "online" | "";
}

@customElement("steam-card-compact")
export class SteamCardCompact extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @property({ attribute: false }) public layout?: string;
    @state() private config?: SteamCardCompactConfig;
    // Pictures that didn't load, so the card falls back instead of showing a broken one
    @state() private failed = new Set<string>();
    @state() private narrow = false;
    /** Whether the Steam logo is the mark alone, as its word wouldn't clear the player's name and longest state. */
    @state() private logoMark = false;
    /**
     * How far the list's header or line has given way to fit: 0 everything, 1 without the pills that count nobody, 2 the
     * pills' words gone, then on the line one more avatar into "+n" at each step.
     */
    @state() private fitStage = 0;
    /** The groups opened or shut by hand, by state, until the page is loaded again. */
    @state() private folds = new Map<string, boolean>();
    /** Whether a group is sliding open or shut, which hides the scrollbar's thumb, as it would change size on every frame. */
    @state() private sliding = false;
    /** The list line's popup: shown by a hover or focus, or pinned by a click. */
    @state() private tip: "shown" | "pinned" | undefined;
    @state() private tipAbove = false;
    private readonly gestures = new Map<string, GestureDetector>();
    private timer?: ReturnType<typeof setInterval>;
    private slideTimer?: number;
    private frame?: number;
    private observed?: Element;
    /** What the header or line was fitted to: the icon, the pills' counts, the avatars and the card's width. */
    private fitKey = "";
    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measureSoon());

    constructor() {
        super();
        // Fades the list's edges where it scrolls, through the card's own lifecycle.
        new ScrollFade(
            this,
            () => this.renderRoot.querySelectorAll<HTMLElement>(".list"),
            () => this.config?.hide_scrollbar === true,
        );
    }

    public static getConfigElement(): HTMLElement {
        return document.createElement("steam-card-compact-editor");
    }

    /** Offers every Steam player there is when the card is added from the picker. */
    public static getStubConfig(hass?: HomeAssistant): Record<string, unknown> {
        const players = steamPlayers({ states: hass?.states ?? {}, entities: hass?.entities });
        return players.length > 0 ? { entity: players } : { auto_populate: true };
    }

    public setConfig(config: SteamCardCompactConfig): void {
        const invalid = () => new Error(translate(browserLanguage(), "common.invalid_configuration"));
        if (!config) {
            throw invalid();
        }
        const badTypes =
            (config.entity != null &&
                typeof config.entity !== "string" &&
                (!Array.isArray(config.entity) || config.entity.some((id) => typeof id !== "string"))) ||
            (config.name_overrides != null && !Array.isArray(config.name_overrides)) ||
            (config.layout != null && !LAYOUTS.includes(config.layout)) ||
            (config.title != null && typeof config.title !== "string") ||
            (config.icon != null && typeof config.icon !== "string") ||
            (config.icon_color != null && typeof config.icon_color !== "boolean") ||
            (config.tap != null && !TAPS.includes(config.tap)) ||
            (config.hide_offline != null && typeof config.hide_offline !== "boolean") ||
            (config.hide_scrollbar != null && typeof config.hide_scrollbar !== "boolean") ||
            (config.pills != null && typeof config.pills !== "boolean") ||
            [config.folded_groups, config.pill_states, config.avatar_states].some(
                (states) => states != null && (!Array.isArray(states) || states.some((status) => typeof status !== "string")),
            );
        if (badTypes) {
            throw invalid();
        }
        const removed = removedOptions(config);
        if (removed.length > 0) {
            throw new Error(translate(browserLanguage(), "common.removed_options").replace("{options}", removed.join(", ")));
        }
        if (kindOf(config) === "list") {
            if (!validRows(config, LIST_MIN_ROWS)) {
                throw new Error(translate(browserLanguage(), "common.invalid_rows").replace("{min}", String(LIST_MIN_ROWS)));
            }
            if (!validHeight(config, LIST_MIN_ROWS)) {
                throw new Error(translate(browserLanguage(), "common.invalid_height").replace("{min}", String(rowsHeight(LIST_MIN_ROWS))));
            }
            if (!validListRows(config)) {
                throw new Error(translate(browserLanguage(), "common.invalid_list_rows"));
            }
        }
        if (JSON.stringify(config.folded_groups) !== JSON.stringify(this.config?.folded_groups)) {
            this.folds = new Map();
        }
        this.config = { ...config };
    }

    private kind(): Kind {
        return kindOf(this.config ?? {});
    }

    /** The configuration with the card's own default for the list's greatest height. */
    private sized(): SteamCardCompactConfig | Record<string, never> {
        return this.config ? { ...this.config, list_rows: this.config.list_rows ?? DEFAULT_LIST_ROWS } : {};
    }

    public getCardSize(): number {
        const kind = this.kind();
        return kind === "list" ? cardSize(this.sized()) : kind === "player" ? 2 : 1;
    }

    /**
     * A whole section by default, never wider than that nor narrower than half of one. One player's own card is a row and a half, which
     * Home Assistant gives it on automatic rows, and a line is one row. The list follows its content unless held.
     */
    public getGridOptions(): Record<string, unknown> {
        const kind = this.kind();
        if (kind === "player") {
            return { columns: 12, min_columns: 6, max_columns: 12, rows: "auto", min_rows: 2, max_rows: 2 };
        }
        if (kind !== "list") {
            return { columns: 12, min_columns: 6, max_columns: 12, rows: 1, min_rows: 1, max_rows: 1 };
        }
        const rows = gridRows(this.config ?? {});
        return { columns: 12, min_columns: 6, max_columns: 12, min_rows: LIST_MIN_ROWS, ...(rows === undefined ? {} : { rows }) };
    }

    // The times ("1 h 20 min", "seen 5 min ago") age while the sensors stay the same, so the card is drawn again every
    // minute. Measured again when it comes back to the page, as its width may have changed meanwhile.
    public connectedCallback(): void {
        super.connectedCallback();
        this.timer = setInterval(() => this.requestUpdate(), 60_000);
        this.requestUpdate();
        // A font that arrives after the card has measured changes its texts' widths but not the card's.
        void document.fonts?.ready.then(() => this.measureSoon());
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        clearInterval(this.timer);
        window.clearTimeout(this.slideTimer);
        // A fold that was sliding ends no slide while the card is off the page.
        this.sliding = false;
        this.gestures.forEach((detector) => detector.dispose());
        this.gestures.clear();
        this.resizes?.disconnect();
        this.observed = undefined;
        cancelAnimationFrame(this.frame ?? 0);
        this.closeTip();
    }

    protected shouldUpdate(changed: PropertyValues): boolean {
        // A card moved to another place starts following its size again at its next render.
        if (!this.config || !this.observed || [...changed.keys()].some((key) => key !== "hass")) {
            return true;
        }
        const previous = changed.get("hass") as HomeAssistant | undefined;
        if (!previous || !this.hass || previous.entities !== this.hass.entities || languageOf(previous) !== languageOf(this.hass)) {
            return true;
        }
        if (this.config.tap === "profile" && previous.devices !== this.hass.devices) {
            return true;
        }
        // With every player listed, a player who appears or goes away counts as a change too
        if (this.config.auto_populate && steamPlayers(previous).join() !== steamPlayers(this.hass).join()) {
            return true;
        }
        return this.watched().some((id) => previous.states[id] !== this.hass?.states[id]);
    }

    protected updated(): void {
        const card = this.renderRoot.querySelector("ha-card") ?? undefined;
        if (card !== this.observed) {
            if (this.observed) this.resizes?.unobserve(this.observed);
            if (card) this.resizes?.observe(card);
            this.observed = card;
        }
        // Before the frame is drawn, so a play time never shows for a frame where it doesn't fit.
        this.fitGames();
        this.measureSoon();
    }

    /** Measured after every render and every change in the card's size, on the next frame and once however often it is asked. */
    private measureSoon(): void {
        cancelAnimationFrame(this.frame ?? 0);
        this.frame = requestAnimationFrame(() => {
            const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
            const width = card?.offsetWidth ?? 0;
            if (!card || width === 0) {
                return;
            }
            if (width < NARROW_PX !== this.narrow) {
                this.narrow = !this.narrow;
                return;
            }
            this.fitGames();
            const kind = this.kind();
            if (kind === "player") {
                this.fitLogo(card);
            } else if (kind === "list-line") {
                this.fitRest(card);
                this.placeTip(card);
            } else if (kind === "list") {
                this.fitRest(card);
                markBar(this, card.querySelector<HTMLElement>(".look-scroll"));
                this.fillRows(card);
            }
        });
    }

    /**
     * A game and its play time on one line: the play time goes while the game's name would be cut short, and then the
     * name is cut. Measured with the time shown, so whether it fits never depends on the last measure.
     */
    private fitGames(): void {
        for (const line of this.renderRoot.querySelectorAll<HTMLElement>(".game.timed")) {
            line.classList.remove("no-time");
            const name = line.querySelector<HTMLElement>(".game-name");
            if (name && name.scrollWidth > name.clientWidth + SLACK_PX) {
                line.classList.add("no-time");
            }
        }
    }

    /**
     * The Steam logo is its word mark while that clears the player's name and the longest a state line can say, so a
     * card doesn't change its logo when its player goes offline, and the mark alone where it doesn't.
     */
    private fitLogo(card: HTMLElement): void {
        const probe = card.querySelector<HTMLElement>(".wordings");
        const name = card.querySelector<HTMLElement>(".big .name");
        if (!probe || !name) {
            return;
        }
        // The name is a block as wide as its column, so its text is measured, not the element.
        const range = document.createRange();
        range.selectNodeContents(name);
        const longest = Math.max(
            range.getBoundingClientRect().width,
            ...[...probe.children].map((child) => (child as HTMLElement).offsetWidth),
        );
        const mark = TEXT_START_PX + longest + LOGO_GAP_PX > card.clientWidth - LOGO_EDGE_PX - LOGO_WORD_PX;
        if (mark !== this.logoMark) {
            this.logoMark = mark;
        }
    }

    /**
     * The header or the list's line gives way a step at a time while it doesn't fit: the pills that count nobody go, then
     * the pills' words, then on the line the last avatars become "+n", and only then is the title cut short. It starts
     * over when anything it measures changes: the kind, the language, the title, the pills, the avatars or the width.
     */
    private fitRest(card: HTMLElement): void {
        const players = this.players();
        const avatars = this.kind() === "list-line" ? this.avatars(players) : [];
        const shown = `${JSON.stringify(this.pillCounts(players))} ${avatars.map((player) => player.entity.entity_id).join()}`;
        const beside = `${iconOf(this.config!) !== ""} ${players.length < this.wanted().length}`;
        const key = `${this.kind()} ${languageOf(this.hass)} ${this.listTitle()} ${beside} ${shown} ${card.clientWidth}`;
        if (key !== this.fitKey) {
            this.fitKey = key;
            if (this.fitStage !== 0) {
                this.fitStage = 0;
                return;
            }
        }
        if (!this.restFits(card) && this.fitStage < 2 + avatars.length) {
            this.fitStage += 1;
        }
    }

    /**
     * The header or the line fits while its title isn't cut short, measured by its text as its box is cut to fit, and its
     * pills and avatars end inside its row, which is all there is to measure when it has no title.
     */
    private restFits(card: HTMLElement): boolean {
        const title = card.querySelector<HTMLElement>(".look-title, .list-line .look-line-main");
        if (title) {
            const range = document.createRange();
            range.selectNodeContents(title);
            if (range.getBoundingClientRect().width > title.getBoundingClientRect().width + SLACK_PX) {
                return false;
            }
        }
        const rest = card.querySelector<HTMLElement>(".look-header .pills, .list-line .line-rest");
        const row = rest?.parentElement;
        if (!rest || !row) {
            return true;
        }
        const box = row.getBoundingClientRect();
        const style = getComputedStyle(row);
        const end = rest.getBoundingClientRect();
        return (
            end.left >= box.left + (parseFloat(style.paddingLeft) || 0) - SLACK_PX &&
            end.right <= box.right - (parseFloat(style.paddingRight) || 0) + SLACK_PX
        );
    }

    /**
     * The popup under the line, or over it where the window has no room below and more above. It is never taller than the
     * room on its side, and its players scroll past that, so a long list of them stays inside the window.
     */
    private placeTip(card: HTMLElement): void {
        const tip = card.querySelector<HTMLElement>(".tip");
        const players = tip?.querySelector<HTMLElement>(".tip-in");
        if (!tip || !players || !this.tip) {
            return;
        }
        const box = card.getBoundingClientRect();
        const below = window.innerHeight - box.bottom - TIP_GAP_PX - TIP_EDGE_PX;
        const over = box.top - TIP_GAP_PX - TIP_EDGE_PX;
        // The box's own padding and border, around the players' full height, which a scroll height gives whatever the cap.
        const frame = tip.offsetHeight - players.clientHeight;
        const above = players.scrollHeight + frame > below && over > below;
        players.style.maxHeight = `${Math.max((above ? over : below) - frame, TIP_LEAST_PX)}px`;
        markBar(this, players);
        if (above !== this.tipAbove) {
            this.tipAbove = above;
        }
    }

    /**
     * Following its content in a sections view, the list ends on a whole row, so the cards under it stay on the rows. What
     * that leaves over goes to a list that scrolls, and otherwise is under the list. The height is the one the card comes
     * to once its groups have slid, so the card slides there with them rather than a row at a time.
     */
    private fillRows(card: HTMLElement): void {
        const list = card.querySelector<HTMLElement>(":scope > .list");
        if (this.layout !== "grid" || heightStyle(this.config ?? {}, this.layout) !== "") {
            card.style.minHeight = "";
            list?.style.removeProperty("max-height");
            return;
        }
        if (!list) {
            // A problem in the list's place fills whatever height there is, so it is given the list's least.
            card.style.minHeight = `${rowsHeight(LIST_MIN_ROWS)}px`;
            return;
        }
        const box = card.getBoundingClientRect();
        const style = getComputedStyle(card);
        const foot = px(style.paddingBottom) + px(style.borderBottomWidth);
        const listBox = list.getBoundingClientRect();
        // A scroll height is a whole number, so a list that shows all of its content is measured by its box.
        const tall = (list.scrollHeight > list.clientHeight ? list.scrollHeight : listBox.height) + slideLeft(list);
        const fill = filledHeights(listBox.top - box.top + foot, tall, listHeight(this.sized()));
        card.style.minHeight = `${fill.card}px`;
        if (fill.list === undefined) {
            list.style.removeProperty("max-height");
        } else {
            list.style.maxHeight = `${fill.list}px`;
        }
    }

    /** The entity ids the card is meant to show. */
    private wanted(): string[] {
        if (!this.hass || !this.config) {
            return [];
        }
        if (this.config.auto_populate) {
            return steamPlayers(this.hass);
        }
        const { entity } = this.config;
        return (typeof entity === "string" ? [entity] : (entity ?? [])).filter(Boolean);
    }

    /** The players and the entities of their devices that the card reads: now playing, level and the pictures. */
    private watched(): string[] {
        const hass = this.hass;
        return hass ? this.wanted().flatMap((id) => deviceEntityIds(hass, id)) : [];
    }

    private players(): Player[] {
        const hass = this.hass;
        if (!hass) {
            return [];
        }
        const found = this.wanted()
            .map((id) => hass.states[id])
            .filter((entity): entity is HassEntity => entity !== undefined)
            .map((entity) => readPlayer(hass, entity));
        return sortByName(hass, found, this.config?.name_overrides);
    }

    private get gameBackground(): boolean {
        return this.config?.game_background !== false;
    }

    /** The list's title, or none for a title of only spaces. */
    private listTitle(): string {
        const title = this.config?.title ?? this.text("common.title");
        return title.trim();
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass || !this.config) {
            return nothing;
        }
        const players = this.players();
        const missing = this.wanted().filter((id) => this.hass!.states[id] === undefined);
        const trouble = this.trouble(players, missing);
        if (trouble) {
            return trouble;
        }
        switch (this.kind()) {
            case "player":
                return this.playerCard(players[0]!);
            case "player-line":
                return this.playerLine(players[0]!);
            case "list-line":
                return this.listLine(players, missing);
            default:
                return this.list(players, missing);
        }
    }

    /** The card when no player is chosen or none of those chosen exists, with only the list's icon and title over it. */
    private trouble(players: Player[], missing: string[]): TemplateResult | undefined {
        if (players.length > 0 || this.config!.auto_populate) {
            return undefined;
        }
        const kind = this.kind();
        const beside = kind.endsWith("line");
        const message = missing.length
            ? problem("missing", this.missingText(missing), { ids: missing, beside })
            : problem("setup", this.text(kind === "player" ? "common.choose_player" : "common.choose_players"), { beside });
        if (beside) {
            return html`<ha-card class="look-line">${message}</ha-card>`;
        }
        if (kind === "player") {
            return html`<ha-card class="player-card" style="height: ${PLAYER_PX}px">${message}</ha-card>`;
        }
        return html`<ha-card class=${this.narrow ? "narrow" : ""} style=${heightStyle(this.config!, this.layout)}>
            ${this.header(undefined)} ${message}
        </ha-card>`;
    }

    private missingText(ids: string[]): string {
        return ids.length === 1 ? this.text("common.missing_one") : this.text("common.missing_other", { count: String(ids.length) });
    }

    // ---- The list ----

    private list(players: Player[], missing: string[]): TemplateResult {
        const held = heightStyle(this.config!, this.layout) !== "";
        const classes = [held ? "held" : "follows", this.narrow && "narrow", this.sliding && "look-sliding"].filter(Boolean).join(" ");
        const groups = this.groups(players);
        const style = heightStyle(this.config!, this.layout) || `--steam-list: ${listHeight(this.sized())}px`;
        const empty =
            players.length === 0
                ? nothingToShow("mdi:account-multiple-outline", this.text("common.no_players"))
                : groups.length === 0
                  ? nothingToShow("mdi:account-off-outline", this.text("common.nobody_online"))
                  : nothing;
        return html`<ha-card class=${classes} style=${style} @transitionend=${this.slid}>
            ${this.header(players)}
            <div class="list look-scroll">
                ${groups.map(([status, group]) => this.panel(status, group))} ${empty}
                ${
                    missing.length
                        ? html`<div class="look-message">
                              <ha-icon icon="mdi:help-circle-outline"></ha-icon>
                              <div class="look-message-text">
                                  <span class="look-message-words">${this.missingText(missing)}</span> ${idsInfo(missing)}
                              </div>
                          </div>`
                        : nothing
                }
            </div>
        </ha-card>`;
    }

    /** The groups the list shows, in their order, without the offline players when they are left out. */
    private groups(players: Player[]): Array<[string, Player[]]> {
        const groups = groupByStatus(players);
        return STATUSES.filter((status) => groups[status]?.length && !(status === "offline" && this.config?.hide_offline)).map((status) => [
            status,
            groups[status],
        ]);
    }

    /** The header, with no title and no icon left out altogether, its pills with it. Over a problem it has no players. */
    private header(players: Player[] | undefined): TemplateResult | typeof nothing {
        const title = this.listTitle();
        if (!title && !iconOf(this.config!)) {
            return nothing;
        }
        return html`<div class="look-header">
            ${this.disc(players)}
            <div class="look-title" title=${title}>${title}</div>
            ${players ? this.pills(players) : nothing}
        </div>`;
    }

    /** The list's icon, in the colour of what its players are doing unless that is switched off, or nothing. */
    private disc(players: Player[] | undefined): TemplateResult | typeof nothing {
        const icon = iconOf(this.config!);
        if (!icon) {
            return nothing;
        }
        const tone = players && this.config!.icon_color !== false ? this.summary(players).tone : "";
        return html`<span class="look-disc" style=${tone ? `--look-state: var(--steam-${tone})` : ""}
            ><ha-icon icon=${icon}></ha-icon
        ></span>`;
    }

    private pillCounts(players: Player[]): Array<[string, number]> {
        return this.config?.pills === false ? [] : pillCounts(players, this.config?.pill_states ?? DEFAULT_PILL_STATES);
    }

    /** The players the list's line shows as avatars, in the order of their states. */
    private avatars(players: Player[]): Player[] {
        return playersIn(players, this.config?.avatar_states ?? DEFAULT_AVATAR_STATES);
    }

    /** A pill for each state asked for, with its icon and count, and its words while they fit. */
    private pills(players: Player[]): TemplateResult | typeof nothing {
        const counts = this.pillCounts(players).filter(([, count]) => count > 0 || this.fitStage < 1);
        if (counts.length === 0) {
            return nothing;
        }
        return html`<span class="pills ${this.fitStage >= 2 ? "short" : ""}">
            ${counts.map(([state, count]) => {
                const words = this.text(`pills.${state}`, { count: String(count) });
                return html`<span class="pill state-pill" style="--pill: ${colourOf(state)}" title=${words}>
                    <ha-icon icon=${STATE_ICONS[state]}></ha-icon><span class="long">${words}</span><span class="short">${count}</span>
                </span>`;
            })}
        </span>`;
    }

    private summary(players: Player[]): Summary {
        const playing = players.filter(inGame).length;
        if (playing > 0) {
            return { text: this.text("common.playing", { count: String(playing) }), tone: "ingame" };
        }
        const online = players.filter((player) => !["offline", "unavailable"].includes(statusOf(player))).length;
        return {
            text: this.text("common.online", { online: String(online), total: String(players.length) }),
            tone: online > 0 ? "online" : "",
        };
    }

    private isOpen(status: string): boolean {
        return this.folds.get(status) ?? !this.config?.folded_groups?.includes(status);
    }

    /** A group with its name, its count and a fold of its players, which its name opens and shuts. */
    private panel(status: string, group: Player[]): TemplateResult {
        const open = this.isOpen(status);
        return html`<div class="panel">
            <button class="group-head" aria-expanded=${open ? "true" : "false"} @click=${() => this.toggle(status)}>
                <span class="group-name">${this.text(`statuses.${status}`)}</span>
                <span class="pill">${group.length}</span>
                ${
                    open
                        ? nothing
                        : html`<span class="folded">
                              ${group.slice(0, FOLDED_AVATARS).map((player) => this.avatarImage(player, "mini"))}
                          </span>`
                }
                <span class="chev-end"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></span>
            </button>
            <div class="fold ${open ? "open" : ""}" ?inert=${!open}>
                <div class="fold-in"><div class="players">${group.map((player) => this.listPlayer(player))}</div></div>
            </div>
        </div>`;
    }

    private toggle(status: string): void {
        this.folds = new Map(this.folds).set(status, !this.isOpen(status));
        this.sliding = true;
        window.clearTimeout(this.slideTimer);
        this.slideTimer = window.setTimeout(() => (this.sliding = false), 1000);
        // With motion reduced nothing slides and no slide ends.
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
            void this.updateComplete.then(() => {
                window.clearTimeout(this.slideTimer);
                this.sliding = false;
            });
        }
    }

    /** A group that has slid lets the scrollbar's thumb back, unless another is still sliding. */
    private readonly slid = (event: TransitionEvent): void => {
        const target = event.target as HTMLElement;
        if (event.propertyName !== "grid-template-rows" || !target.classList?.contains("fold")) {
            return;
        }
        const moving = [...this.renderRoot.querySelectorAll(".fold")].some(
            (fold) => fold !== target && (fold.getAnimations?.().length ?? 0) > 0,
        );
        if (!moving) {
            window.clearTimeout(this.slideTimer);
            this.sliding = false;
        }
    };

    private listPlayer(player: Player): TemplateResult {
        const playing = inGame(player);
        const art = this.backdrop(player);
        return html`<div class="player ${this.mood(player)}">
            ${this.cover(player)}
            ${
                playing && this.gameBackground && art
                    ? html`<img src=${art} class="row-picture" alt="" @error=${() => this.fail(art)} />`
                    : nothing
            }
            ${this.avatar(player)}
            <div class="details">
                ${this.nameLine(player)}
                ${
                    playing
                        ? this.gameLine(player, true)
                        : player.entity.state === "offline"
                          ? html`<div class="seen">${this.lastSeen(player)}</div>`
                          : nothing
                }
            </div>
        </div>`;
    }

    // ---- One player ----

    private playerCard(player: Player): TemplateResult {
        const playing = inGame(player);
        const logo =
            playing && this.gameBackground && player.hero && player.logo && !this.failed.has(player.hero) && !this.failed.has(player.logo);
        return html`<ha-card class="player-card ${this.mood(player)}" style="height: ${PLAYER_PX}px">
            <div class="big ${logo ? "with-logo" : ""}">
                ${this.cover(player)} ${this.gameBackground ? (playing ? this.gameArt(player) : this.steamLogo()) : nothing}
                ${this.avatar(player)}
                <div class="details">
                    ${this.nameLine(player)}
                    <div class="state" title=${this.stateText(player)}>${this.stateText(player)}</div>
                    ${playing ? this.gameLine(player, false) : nothing}
                </div>
            </div>
        </ha-card>`;
    }

    /** The Steam logo behind a player in no game, with every wording of the state line laid out to measure it by. */
    private steamLogo(): TemplateResult {
        const amounts: Array<[string, string]> = [
            ["59", "minutes"],
            ["23", "hours"],
            ["6", "days"],
            ["99", "weeks"],
        ];
        const wordings = [
            ...STATUSES.filter((status) => status !== "ingame").map((status) => this.text(`statuses.${status}`)),
            ...amounts.map(([amount, unit]) => this.text("common.last_seen", { amount, unit: this.text(`time_units.${unit}`) })),
        ];
        return html`<div class="steam-logo ${this.logoMark ? "mark" : ""}">${this.logoMark ? STEAM_MARK : STEAM_LOGO}</div>
            <div class="wordings" aria-hidden="true">${wordings.map((wording) => html`<span>${wording}</span>`)}</div>`;
    }

    private playerLine(player: Player): TemplateResult {
        const playing = inGame(player);
        const art = this.backdrop(player);
        return html`<ha-card class="look-line player-line ${this.mood(player)}">
            ${this.cover(player)}
            ${
                playing && this.gameBackground && art
                    ? html`<img src=${art} class="line-picture" alt="" @error=${() => this.fail(art)} />`
                    : nothing
            }
            ${this.avatar(player, false)} ${this.nameLine(player, "look-line-main")}
            <span class="line-rest">
                ${playing ? this.gameLine(player, true) : html`<span class="says">${this.stateText(player)}</span>`}
            </span>
        </ha-card>`;
    }

    // ---- The list as a line ----

    private listLine(players: Player[], missing: string[]): TemplateResult {
        const avatars = this.avatars(players);
        const cut = Math.min(avatars.length, Math.max(0, this.fitStage - 2));
        const shown = avatars.slice(0, avatars.length - cut);
        const parts = html`${this.pills(players)}
        ${shown.length > 0 ? html`<span class="strips">${shown.map((player) => this.strip(player))}</span>` : nothing}
        ${cut > 0 ? html`<span class="more">+${cut}</span>` : nothing}`;
        const rest =
            avatars.length === 0
                ? html`<span class="line-rest">${parts}</span>`
                : html`<button
                      class="line-rest tip-target ${this.tip === "pinned" ? "open" : ""}"
                      aria-expanded=${this.tip === "pinned" ? "true" : "false"}
                      aria-label=${this.summary(players).text}
                      @pointerenter=${() => !this.tip && (this.tip = "shown")}
                      @pointerleave=${() => this.tip === "shown" && (this.tip = undefined)}
                      @focus=${(event: FocusEvent) => (event.target as HTMLElement).matches(":focus-visible") && !this.tip && (this.tip = "shown")}
                      @blur=${() => this.tip === "shown" && (this.tip = undefined)}
                      @click=${this.tipClick}
                  >
                      ${parts}
                  </button>`;
        return html`<ha-card class="look-line list-line">
            ${this.disc(players)}
            <span class="look-line-main" title=${this.listTitle()}>${this.listTitle()}</span>
            ${missing.length ? idsInfo(missing) : nothing} ${rest} ${avatars.length > 0 ? this.tipBox(avatars) : nothing}
        </ha-card>`;
    }

    /** The game's art behind a player's row: the hero, which has no logo in it to run under the texts, else the header. */
    private backdrop(player: Player): string | undefined {
        return [player.hero, player.header].find((url) => url && !this.failed.has(url));
    }

    /**
     * A player on the list's line: their avatar framed in their state's colour, and for a player in a game a strip of
     * their game's portrait behind it, the line's whole height.
     */
    private strip(player: Player): TemplateResult {
        const playing = inGame(player);
        const state = playing ? "ingame" : statusOf(player);
        const art = playing ? [player.capsule, player.header].find((url) => url && !this.failed.has(url)) : undefined;
        return html`<span class="strip ${state}" style="--face: ${colourOf(state)}">
            ${this.gameBackground && art ? html`<img class="capsule" src=${art} alt="" @error=${() => this.fail(art)} />` : nothing}
            ${this.avatarImage(player, "face")}
        </span>`;
    }

    /**
     * The popup of the list's line: a block for each player on it, with their game and how long it has been played, or
     * what Steam says they are doing.
     */
    private tipBox(players: Player[]): TemplateResult {
        return html`<div class="tip ${this.tip ?? ""} ${this.tipAbove ? "above" : ""}" ?hidden=${!this.tip} role="tooltip">
            <div class="tip-in look-scroll">
                ${players.map(
                    (player) =>
                        html`<div class="tip-block">
                            ${this.avatarImage(player, "tip-face")}
                            <div class="tip-title">${this.name(player)}</div>
                            ${inGame(player) ? this.gameLine(player, true) : html`<div class="tip-state">${this.stateText(player)}</div>`}
                        </div>`,
                )}
            </div>
        </div>`;
    }

    /** A click or a tap on the players pins the popup, or closes it again. */
    private readonly tipClick = (event: MouseEvent): void => {
        event.stopPropagation();
        if (this.tip === "pinned") {
            this.closeTip();
            return;
        }
        this.tip = "pinned";
        document.addEventListener("click", this.outsideClick, true);
    };

    private closeTip(): void {
        this.tip = undefined;
        document.removeEventListener("click", this.outsideClick, true);
    }

    /** A click anywhere else on the page closes a pinned popup. */
    private readonly outsideClick = (event: MouseEvent): void => {
        if (!event.composedPath().includes(this)) this.closeTip();
    };

    // ---- Parts ----

    /**
     * What takes a player's tap: a link or a button over the whole player, under the game's link. It opens the player's page
     * on Steam or their details, or on a card of one player runs the card's tap, hold and double tap, through Home
     * Assistant's own action handler with the player as the entity. A player that does nothing on a tap has none.
     */
    private cover(player: Player): TemplateResult | typeof nothing {
        const id = player.entity.entity_id;
        const profile = (this.config!.tap ?? DEFAULT_TAP) === "profile";
        const url = profile ? profileUrl(this.hass!, id) : undefined;
        if (url) {
            return html`<a class="cover" href=${url} target="_blank" rel="noopener noreferrer" aria-label=${this.name(player)}></a>`;
        }
        if (profile || !ofOne(this.config!)) {
            return html`<button class="cover" aria-label=${this.name(player)} @click=${() => this.moreInfo(id)}></button>`;
        }
        if (!isTappable(this.config!)) {
            return nothing;
        }
        const gestures = this.gesturesFor(id);
        return html`<button
            class="cover"
            aria-label=${this.name(player)}
            @pointerdown=${(event: PointerEvent) => gestures.pointerDown(event)}
            @pointerup=${() => gestures.pointerUp()}
            @pointercancel=${() => gestures.pointerUp()}
            @pointerleave=${() => gestures.pointerUp()}
            @click=${() => gestures.click()}
        ></button>`;
    }

    private gesturesFor(entity: string): GestureDetector {
        let detector = this.gestures.get(entity);
        if (!detector) {
            detector = new GestureDetector(
                () => this.config,
                (gesture) => this.act(entity, gesture),
            );
            this.gestures.set(entity, detector);
        }
        return detector;
    }

    /**
     * The game behind a player's own card: its wide hero picture, shaded under the text, with its logo at the right. A game
     * without a hero picture gets its own picture dimmed.
     */
    private gameArt(player: Player): TemplateResult | typeof nothing {
        const { hero, logo } = player;
        if (hero && !this.failed.has(hero)) {
            return html`
                <img src=${hero} class="hero" alt="" @error=${() => this.fail(hero)} />
                <div class="shade"></div>
                ${logo && !this.failed.has(logo) ? html`<img src=${logo} class="logo" alt="" @error=${() => this.fail(logo)} />` : nothing}
            `;
        }
        const picture = player.main ?? player.header;
        return picture && !this.failed.has(picture)
            ? html`<img src=${picture} class="big-picture" alt="" @error=${() => this.fail(picture)} />`
            : nothing;
    }

    /** "In game · 1 h 20 min", the state, or when the player was last seen. */
    private stateText(player: Player): string {
        if (inGame(player)) {
            const time = playTime(player.gameSince);
            const label = this.text("statuses.ingame");
            return time ? `${label} · ${this.duration(time).replaceAll(" ", "\u00a0")}` : label;
        }
        return (player.entity.state === "offline" && this.lastSeen(player)) || this.text(`statuses.${statusOf(player)}`);
    }

    /**
     * The game with its icon and, where `timed`, how long it has been played, on one line: the time goes first where it
     * doesn't fit, then the name is cut short. The name opens the game in the Steam store.
     */
    private gameLine(player: Player, timed: boolean): TemplateResult {
        const time = timed ? playTime(player.gameSince) : undefined;
        const played = time ? this.duration(time).replaceAll(" ", "\u00a0") : "";
        const name = player.gameId
            ? html`<a class="game-name" href="${STORE_URL}${player.gameId}" target="_blank" rel="noreferrer" title=${player.game ?? ""}
                  >${player.game}</a
              >`
            : html`<span class="game-name" title=${player.game ?? ""}>${player.game}</span>`;
        return html`<div class="game ${played ? "timed" : ""}">
            ${player.gameIcon ? html`<img src=${player.gameIcon} class="game-icon" alt="" />` : nothing}${name}
            ${played ? html`<span class="play-time" title=${played}>· ${played}</span>` : nothing}
        </div>`;
    }

    private name(player: Player): string {
        return displayName(this.hass!, player.entity, this.config?.name_overrides);
    }

    /** The player's name, with the whole of it as a tooltip, as it is cut short. */
    private nameLine(player: Player, extra = ""): TemplateResult {
        const name = this.name(player);
        return html`<span class="name ${extra}" title=${name}>${name}</span>`;
    }

    /** The avatar, ringed in the colour of the player's state, with their Steam level in the corner. */
    private avatar(player: Player, level = true): TemplateResult {
        return html`<div class="avatar-wrap">
            ${this.avatarImage(player, "avatar")}
            ${
                !level || player.level === undefined
                    ? nothing
                    : html`<span class="level" title=${this.text("common.level", { level: player.level })}>${player.level}</span>`
            }
        </div>`;
    }

    private avatarImage(player: Player, kind: string): TemplateResult {
        const picture = avatarUrl(player.entity);
        return picture
            ? html`<img src=${picture} class="${kind} ${this.mood(player)}" alt="" />`
            : html`<span class="${kind} ${this.mood(player)} blank"></span>`;
    }

    /** The state the card draws a player in: in a game, or whatever Steam says. */
    private mood(player: Player): string {
        return inGame(player) ? "ingame" : statusOf(player);
    }

    private fail(url: string): void {
        this.failed = new Set(this.failed).add(url);
    }

    private act(entity: string, gesture: Gesture): void {
        const { tap_action, hold_action, double_tap_action } = this.config ?? {};
        this.dispatchEvent(
            new CustomEvent("hass-action", {
                detail: { config: { entity, tap_action, hold_action, double_tap_action }, action: gesture },
                bubbles: true,
                composed: true,
            }),
        );
    }

    private moreInfo(entityId: string): void {
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
    }

    /** "Seen 5 min ago", or nothing when the player has no such time. */
    private lastSeen(player: Player): string {
        const since = elapsed(player.lastOnline);
        if (!since) {
            return "";
        }
        // "1 day", not "1 days": the units of one have texts of their own
        const unit = this.text(since.amount === 1 ? `time_units.one_${since.unit}` : `time_units.${since.unit}`);
        return this.text("common.last_seen", { amount: String(since.amount), unit }).replace(
            `${since.amount} ${unit}`,
            `${since.amount}\u00a0${unit}`,
        );
    }

    private duration(time: { hours: number; minutes: number }): string {
        if (time.hours === 0) {
            return this.text("common.minutes", { minutes: String(time.minutes) });
        }
        // "2 h", not "2 h 0 min"
        return time.minutes === 0
            ? this.text("common.hours", { hours: String(time.hours) })
            : this.text("common.hours_minutes", { hours: String(time.hours), minutes: String(time.minutes) });
    }

    private text(key: string, values: Record<string, string> = {}): string {
        return Object.entries(values).reduce(
            (text, [name, value]) => text.replace(`{${name}}`, value),
            translate(languageOf(this.hass), key),
        );
    }

    static get styles(): CSSResultGroup {
        return [lookHeader, lookScroll, lookMessage, lookLine, cardStyles, fadeStyles];
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "steam-card-compact": SteamCardCompact;
    }
}
