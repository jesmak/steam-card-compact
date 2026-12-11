/**
 * The looks the cards share, one fragment for each part. A card lists the fragments it uses before its own styles, and
 * overrides one in its own styles only with the reason in a comment. Every class here starts with `look-`, as the cards
 * use the short names for parts of their own. The file is copied as it is between the cards, so it holds parts a card
 * may not have.
 *
 * Each fragment is made inside a function marked pure. esbuild keeps a bare css`` template in the bundle of a card that
 * never uses it, as it can't tell that the tag has no side effects.
 */
import { css, html, nothing } from "lit";
import type { TemplateResult } from "lit";

/**
 * The header row, always 32 px high, so the titles of cards side by side line up: `look-header` holds an optional
 * `look-disc` with an icon in it, the `look-title` and one thing at its right. A smaller text that belongs to the title
 * is a `look-sub` right after the row. A card with one overall state sets `--look-state` to that state's colour on the
 * disc.
 */
export const lookHeader = /* @__PURE__ */ (() => css`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();

/**
 * A part that scrolls, `look-scroll`. The scrollbar's room is always kept, in the card's side padding with the 4 px bar
 * in its middle, so the content is as wide scrolling as not. The padding is `--look-pad`, 16 px unless the card sets
 * another, and `--look-bar` is what the bar takes, which `markBar` measures.
 *
 * Chrome ignores a hand-styled bar once scrollbar-width or scrollbar-color is set, and Home Assistant sets the colour on
 * the page, which is inherited. So the colour is reset here, and both are left to the browsers that have nothing else.
 */
export const lookScroll = /* @__PURE__ */ (() => css`
    .look-scroll {
        overflow-y: auto;
        scrollbar-gutter: stable;
        scrollbar-color: auto;
        margin-inline-end: calc((var(--look-pad, 16px) + var(--look-bar, 0px)) / -2);
        padding-inline-end: max(0px, (var(--look-pad, 16px) - var(--look-bar, 0px)) / 2);
    }

    .look-scroll::-webkit-scrollbar {
        width: 4px;
    }

    .look-scroll::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
    }

    .look-scroll::-webkit-scrollbar-thumb:hover {
        background: var(--secondary-text-color);
    }

    /* While a fold slides, set by the card on an ancestor, the thumb would change size on every frame. */
    .look-sliding .look-scroll::-webkit-scrollbar-thumb {
        background: transparent;
    }

    @supports not selector(::-webkit-scrollbar) {
        .look-scroll {
            scrollbar-width: thin;
            scrollbar-color: color-mix(in srgb, var(--secondary-text-color) 45%, transparent) transparent;
        }
    }
`)();

/**
 * Tells the styles what a scrollbar takes of the card's scrollers, as `--look-bar` on the card's element: 0 where
 * scrollbars lie over the content or the scroller hides its bar. Called after each render, with any one of the card's
 * `look-scroll` parts, as they all get the same bar.
 */
export function markBar(host: HTMLElement, scroller: HTMLElement | null | undefined): void {
    host.style.setProperty("--look-bar", `${scroller ? scroller.offsetWidth - scroller.clientWidth : 0}px`);
}

/**
 * Scrolls a scroller as little as shows a part that opened under its edge: down until `last` ends inside it, but never
 * so far that `first`, the line that opened it, leaves the top.
 */
export function revealIn(scroller: HTMLElement, first: HTMLElement, last: HTMLElement): void {
    const box = scroller.getBoundingClientRect();
    const down = Math.min(last.getBoundingClientRect().bottom - box.bottom, first.getBoundingClientRect().top - box.top);
    if (down > 0) {
        scroller.scrollBy({ top: down, behavior: "smooth" });
    }
}

/**
 * Pills that choose: a `look-pills` row of `look-pill` buttons, the chosen one with `on`. They change the data one part
 * of the card shows, or choose among a number of things that varies.
 */
export const lookPills = /* @__PURE__ */ (() => css`
    .look-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    .look-pill {
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        border: 1px solid var(--divider-color);
        background: none;
        color: var(--primary-text-color);
        border-radius: 999px;
        padding: 3px 10px;
        white-space: nowrap;
        cursor: pointer;
    }

    .look-pill.on {
        border-color: var(--primary-color);
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .look-pill:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    @media (hover: hover) {
        .look-pill:not(.on):hover {
            border-color: var(--secondary-text-color);
        }
    }
`)();

/**
 * A card in one row of a sections view, 56 px whatever it says: `look-line` holds a `look-disc`, the `look-line-main`
 * text, the `look-line-rest` from `lineRest()` at its right, and optionally a button with its text in a
 * `look-line-label`. The main text has the first claim on the room. The rest is in words while they fit, then as icons
 * with their counts, then left out, and the button drops its label when the main text would be cut, all as
 * `measureLine()` decides after each render. Its result goes on the row as `look-fit-icons`, `look-fit-none` and
 * `look-line-iconic`. A line that is inside its card rather than the card itself is also `look-line-inset`.
 */
export const lookLine = /* @__PURE__ */ (() => css`
    .look-line {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 56px;
        padding: 12px;
    }

    /* A line inside a card of 56 px, rather than the card itself, has what the card's border leaves, or it runs past the
       card's inside and its content sits below the middle. */
    .look-line.look-line-inset {
        height: calc(56px - 2 * var(--ha-card-border-width, 1px));
    }

    .look-line-main {
        flex: 0 1 auto;
        min-width: 0;
        font-size: 16px;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Its basis is 0, so the main text has the first claim on the room. The words and the icons lie in one cell, the
       hidden one keeping its width, so each can be measured whichever is shown. */
    .look-line-rest {
        flex: 1 1 0;
        min-width: 0;
        display: grid;
        justify-items: end;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
    }

    .look-rest-long,
    .look-rest-short {
        grid-area: 1 / 1;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .look-rest-short {
        display: flex;
        align-items: center;
        gap: 10px;
        visibility: hidden;
    }

    .look-fit-icons .look-rest-long,
    .look-fit-none .look-rest-long {
        visibility: hidden;
    }

    .look-fit-icons .look-rest-short {
        visibility: visible;
    }

    .look-rest-item {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 16px;
    }

    .look-rest-item ha-icon {
        display: flex;
    }

    /* A part that is only an icon, in the words before the rest. */
    .look-rest-icon {
        display: inline-flex;
        vertical-align: -3px;
        margin-inline-end: 6px;
        --mdc-icon-size: 16px;
    }

    .look-rest-short .look-rest-icon {
        margin-inline-end: 0;
    }

    /* Hidden but still laid out, out of the flow at the row's end, so measureLine() can read the room it needs. */
    .look-line-iconic .look-line-label {
        position: absolute;
        inset-inline-end: 0;
        visibility: hidden;
        white-space: nowrap;
        pointer-events: none;
    }
`)();

/** One thing a line says after its main text. */
export interface LinePart {
    /** In words. A part without words is its icon there, before the rest. */
    long?: string;
    /** Beside its icon, where the words don't fit. A part without an icon is left out there. */
    short?: string | number;
    icon?: string;
    /** A class of the card's own, for its colour. */
    tone?: string;
    /** Left out of the icons, the first thing to go. */
    minor?: boolean;
    /** The tooltip, the words by default. */
    title?: string;
}

/** How a line's rest is shown, and whether its button keeps its text. */
export interface LineFit {
    rest: "words" | "icons" | "none";
    label: boolean;
}

/** The rest of a line in words and as icons, both laid out so `measureLine()` can measure each. */
export function lineRest(parts: LinePart[], fit: LineFit): TemplateResult {
    const icon = (part: LinePart) => {
        const title = part.title ?? part.long ?? "";
        return html`<ha-icon
            class="look-rest-icon ${part.tone ?? ""}"
            icon=${part.icon ?? ""}
            title=${title}
            aria-label=${title}
        ></ha-icon>`;
    };
    const worded = parts.filter((part) => part.long);
    return html`<span class="look-line-rest">
        <span class="look-rest-long" aria-hidden=${fit.rest === "words" ? "false" : "true"}
            >${parts.filter((part) => !part.long && part.icon).map(icon)}${worded.map(
                (part, index) =>
                    html`${index ? " · " : ""}<span class=${part.tone ?? ""} title=${part.title ?? nothing}>${part.long}</span>`,
            )}</span
        >
        <span class="look-rest-short" aria-hidden=${fit.rest === "icons" ? "false" : "true"}>
            ${parts
                .filter((part) => part.icon && !part.minor)
                .map((part) =>
                    part.long || part.short !== undefined
                        ? html`<span
                              class="look-rest-item ${part.tone ?? ""}"
                              title=${part.title ?? part.long ?? ""}
                              aria-label=${part.title ?? part.long ?? ""}
                              ><ha-icon icon=${part.icon!}></ha-icon>${part.short ?? nothing}</span
                          >`
                        : icon(part),
                )}
        </span>
    </span>`;
}

/** Room for a measure read in fractions of a pixel, smaller than the 1/64 px a browser lays out in. */
const SLACK_PX = 0.01;
/**
 * The room a dropped label needs beyond its own text before it comes back: what the button's padding, icon and gap add
 * over its icon alone, with some to spare. Without it, a label that came back would cut the main text and drop again,
 * on and off.
 */
const LABEL_ROOM_PX = 24;

/**
 * How a line fits, measured after a render with `drawn`, what that render showed: the button keeps its text while the
 * main text isn't cut by it, and gets it back once the rest has the text's room to give, as the text comes first. The rest is in words
 * while they fit, then as icons while those fit, then left out. A card renders again when the result differs.
 */
export function measureLine(root: ParentNode, drawn: LineFit): LineFit {
    const cut = (part: HTMLElement | null) => !!part && part.scrollWidth > part.clientWidth + SLACK_PX;
    const empty = (part: HTMLElement | null) => !part || (!part.textContent?.trim() && !part.childElementCount);
    const main = root.querySelector<HTMLElement>(".look-line-main");
    const text = root.querySelector<HTMLElement>(".look-line-label");
    // Without a button the next one starts with its text, and is measured once drawn.
    let label = true;
    if (text && main) {
        if (drawn.label) {
            label = !cut(main);
        } else {
            // The rest takes what the main text and the button leave, so its width is the room the text would have.
            const free = root.querySelector<HTMLElement>(".look-line-rest")?.clientWidth ?? 0;
            label = !cut(main) && free >= text.offsetWidth + LABEL_ROOM_PX;
        }
    }
    const long = root.querySelector<HTMLElement>(".look-rest-long");
    const short = root.querySelector<HTMLElement>(".look-rest-short");
    const rest = empty(long) || !cut(long) ? "words" : !empty(short) && !cut(short) ? "icons" : "none";
    return { rest, label };
}
