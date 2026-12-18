/**
 * The parts the cards' visual editors share: ha-form fields built the same way on every card, the text drawn between two
 * forms, a list of items that each open their own settings under them, and the wait for typing to pause. The texts are
 * the card's own: a field's label is `editor.<name>` and its helper `editor.<name>_helper`, read through the `text`
 * function the card passes in, which returns the key itself for a text the card lacks. Every class here starts with
 * `editor-`, so a card's editor keeps the short names for parts of its own. The file is copied as it is between the
 * cards, so it holds parts an editor may not have.
 *
 * Each style fragment is made inside a function marked pure, as in `look.ts`, so a card that never uses one doesn't
 * carry it.
 */
import { css, html, nothing } from "lit";
import type { TemplateResult } from "lit";

/** A card's text for a key, or the key itself when the card has none. */
export type Text = (key: string) => string;

/**
 * A field's helper, or none when the card has no text for it. `title` is the card's default title, which the title's
 * helper names as `{title}`, read from the text the card draws it with, so a translation can't have the two differ.
 */
export function helperOf(text: Text, name: string, title = ""): string | undefined {
    const key = `editor.${name}_helper`;
    const helper = text(key);
    return helper === key ? undefined : helper.replace("{title}", () => title);
}

/** A dropdown that can't be empty. It is required, which takes its clear button off. Its values read `editor.<name>_<value>`. */
export function dropdown(name: string, values: readonly string[], text: Text): Record<string, unknown> {
    return {
        name,
        required: true,
        selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } },
    };
}

/** The card's layout, the editor's first field, as it decides which of the others there are. */
export function layoutField(layouts: readonly string[], text: Text): Record<string, unknown> {
    return dropdown("layout", layouts, text);
}

/**
 * The list's greatest height in rows, while the card follows its content. Held to a height, by the layout tab's rows or
 * its own, the card gives its list the room there is, so the field is left out: pass `heightStyle(config, "grid") !== ""`.
 */
export function listRowsField(held: boolean): Record<string, unknown>[] {
    return held ? [] : [{ name: "list_rows", selector: { number: { min: 1, max: 20, step: 1, mode: "box" } } }];
}

/** What a tap, a hold and a double tap do, folded under Interactions, the editor's last part. A tap opens more-info. */
export function interactionsSection(): Record<string, unknown> {
    return {
        type: "expandable",
        name: "interactions",
        flatten: true,
        schema: [
            { name: "tap_action", selector: { ui_action: { default_action: "more-info" } } },
            { name: "hold_action", selector: { ui_action: { default_action: "none" } } },
            { name: "double_tap_action", selector: { ui_action: { default_action: "none" } } },
        ],
    };
}

/**
 * The parts of the card to tick, in the order the card shows them. `offered` are the parts the chosen layout has, and
 * `label` names each one. The form's value is the parts ticked, which `shownOf` and `hiddenOf` turn to and from the card's
 * own option.
 */
export function shownField(offered: readonly string[], label: (part: string) => string): Record<string, unknown> {
    return {
        name: "shown",
        selector: { select: { multiple: true, mode: "list", options: offered.map((value) => ({ value, label: label(value) })) } },
    };
}

/** The parts the form shows ticked: those offered that the configuration doesn't hide. */
export function shownOf(offered: readonly string[], hidden: readonly string[] | undefined): string[] {
    return offered.filter((part) => !(hidden ?? []).includes(part));
}

/**
 * The parts to hide once the form's ticks change: those offered and left unticked, and those of other layouts as they
 * were, so switching the layout back finds them hidden still. `all` gives the order.
 */
export function hiddenOf(
    all: readonly string[],
    offered: readonly string[],
    shown: readonly string[],
    hidden: readonly string[] | undefined,
): string[] {
    return all.filter((part) => (offered.includes(part) ? !shown.includes(part) : (hidden ?? []).includes(part)));
}

/**
 * A helper text drawn between two forms, where ha-form can't put one: under a list of objects, whose own helper Home
 * Assistant doesn't show. The form after it keeps ha-form's own gap from it.
 */
export const editorHelperStyle = /* @__PURE__ */ (() => css`
    .editor-helper {
        margin: 8px 0 24px;
        padding: 0 16px;
        font-size: 12px;
        line-height: 1.4;
        color: var(--secondary-text-color);
    }
`)();

/** How long typing pauses before a typed change goes to Home Assistant. */
export const TYPING_MS = 350;

/**
 * Whether the only fields that differ between two versions of an object are text fields typed into, so the change can
 * wait for typing to pause. A choice from a list or a picker goes at once.
 */
export function typedOnly(after: object | undefined, before: object | undefined, texts: readonly string[]): boolean {
    const a = (after ?? {}) as Record<string, unknown>;
    const b = (before ?? {}) as Record<string, unknown>;
    const changed = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((key) => JSON.stringify(a[key]) !== JSON.stringify(b[key]));
    return changed.length > 0 && changed.every((key) => texts.includes(key));
}

/**
 * Sends an editor's changes, a typed one once typing pauses, a click at once along with anything typed before it, so the
 * card isn't rebuilt on every key. Leaving a text field sends what was typed in it, before a click on the dialog's save
 * button lands: an event sent once the editor has left the page would reach nobody.
 */
export class Typing {
    private pending?: number;

    public constructor(
        host: HTMLElement,
        private readonly send: () => void,
    ) {
        host.addEventListener("focusout", () => {
            if (this.pending !== undefined) this.now();
        });
    }

    /** A change made: a typed one waits, any other goes now. */
    public changed(typed: boolean): void {
        window.clearTimeout(this.pending);
        if (typed) this.pending = window.setTimeout(() => this.now(), TYPING_MS);
        else this.now();
    }

    private now(): void {
        window.clearTimeout(this.pending);
        this.pending = undefined;
        this.send();
    }
}

/** The texts of a list's moving and removing buttons. */
export interface ToolTexts {
    up: string;
    down: string;
    remove: string;
}

/** An item's buttons: up, down and remove. The first can't go up nor the last down. */
export function editorTools(
    index: number,
    count: number,
    texts: ToolTexts,
    move: (by: number) => void,
    remove: () => void,
): TemplateResult {
    return html`<button class="editor-act" title=${texts.up} ?disabled=${index === 0} @click=${() => move(-1)}>
            <ha-icon icon="mdi:arrow-up"></ha-icon>
        </button>
        <button class="editor-act" title=${texts.down} ?disabled=${index === count - 1} @click=${() => move(1)}>
            <ha-icon icon="mdi:arrow-down"></ha-icon>
        </button>
        <button class="editor-act" title=${texts.remove} @click=${remove}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
        </button>`;
}

/** One item of a list: what it is, which opens its settings under it, and its buttons. */
export interface ItemRow {
    icon: string;
    title: string;
    /** A line under the title, such as what the item holds. */
    sub?: string;
    open: boolean;
    toggle: () => void;
    /** The buttons after it, usually `editorTools`. */
    tools: TemplateResult | typeof nothing;
    /** The item's settings, drawn under it while it is open. */
    form: () => TemplateResult;
}

/** A row of the list, with the item's settings under it while it is open. A nested list's items have no chevron. */
function itemRow(item: ItemRow, nested: boolean): TemplateResult {
    return html`<div class="editor-item ${item.open ? "open" : ""}">
            <button class="editor-pick" aria-expanded=${item.open ? "true" : "false"} @click=${item.toggle}>
                <span class="editor-icon"><ha-icon icon=${item.icon}></ha-icon></span>
                <span class="editor-text"><b>${item.title}</b>${item.sub ? html`<small>${item.sub}</small>` : nothing}</span>
                ${nested ? nothing : html`<ha-icon class="editor-chevron" icon="mdi:chevron-right"></ha-icon>`}
            </button>
            ${item.tools}
        </div>
        ${item.open ? html`<div class="editor-item-form">${item.form()}</div>` : nothing}`;
}

/** A list's texts: its heading, what it says while empty, and its add button. */
export interface ListTexts {
    heading: string;
    none: string;
    add: string;
}

/**
 * A list of items, each a row that opens its settings under it: a heading with the count, the rows, and a button that
 * adds one. A list inside an open item's settings is `nested`, drawn on the card's colour. `after` goes under the add
 * button, such as a choice of what to add.
 */
export function editorList(
    items: ItemRow[],
    texts: ListTexts,
    add: () => void,
    options: { nested?: boolean; adding?: boolean; after?: TemplateResult | typeof nothing } = {},
): TemplateResult {
    const nested = options.nested ?? false;
    return html`<div class="editor-list ${nested ? "nested" : ""}">
        <div class="editor-heading">${texts.heading}<span>${items.length}</span></div>
        ${items.length ? items.map((item) => itemRow(item, nested)) : html`<div class="editor-none">${texts.none}</div>`}
        <button class="editor-add" aria-expanded=${options.adding === undefined ? nothing : String(options.adding)} @click=${add}>
            <ha-icon icon=${options.adding ? "mdi:close" : "mdi:plus"}></ha-icon>${texts.add}
        </button>
        ${options.after ?? nothing}
    </div>`;
}

/**
 * The list's look. An open item is a panel in the secondary background with its settings, and a list inside it is drawn
 * on the card's colour. Hover follows card-look.md: a row's 12 % tint, a round button's tint and the primary text
 * colour, a chevron in the primary text colour and the add button's border in the secondary text colour, all inside `@media (hover: hover)`.
 */
export const editorListStyle = /* @__PURE__ */ (() => css`
    .editor-list {
        margin: 16px 0;
        --editor-panel: var(--secondary-background-color);
    }
    .editor-list.nested {
        margin: 12px 0 4px;
        --editor-panel: var(--card-background-color);
    }
    .editor-heading {
        display: flex;
        justify-content: space-between;
        font-weight: 500;
        margin-bottom: 6px;
    }
    .editor-heading span,
    .editor-none {
        color: var(--secondary-text-color);
        font-weight: 400;
    }
    .editor-item {
        display: flex;
        align-items: center;
        gap: 4px;
        border-radius: 8px;
    }
    .editor-item.open {
        background: var(--editor-panel);
        border-radius: 8px 8px 0 0;
    }
    .editor-pick,
    .editor-act,
    .editor-add {
        font: inherit;
        color: inherit;
        background: none;
        border: 0;
        cursor: pointer;
    }
    .editor-act:disabled {
        cursor: default;
        opacity: 0.35;
    }
    .editor-pick {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px;
        text-align: left;
        border-radius: 8px;
    }
    .editor-list.nested .editor-pick {
        padding: 4px;
    }
    .editor-icon {
        flex: none;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--editor-panel);
        color: var(--state-icon-color);
        --mdc-icon-size: 18px;
        line-height: 0;
    }
    .editor-text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
    }
    .editor-text b {
        font-weight: 500;
    }
    .editor-text b,
    .editor-text small {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .editor-text small {
        color: var(--secondary-text-color);
        font-size: 12px;
    }
    .editor-chevron {
        flex: none;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
        transition: transform var(--ha-animation-duration-normal, 250ms) ease;
    }
    .editor-item.open .editor-chevron {
        transform: rotate(90deg);
    }
    .editor-act {
        flex: none;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }
    .editor-item-form {
        background: var(--editor-panel);
        border-radius: 0 0 8px 8px;
        padding: 4px 12px 12px;
        margin-bottom: 6px;
    }
    .editor-list.nested .editor-item-form {
        padding: 4px 8px;
    }
    .editor-add {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        padding: 6px 12px;
        border-radius: 999px;
        color: var(--primary-color);
        border: 1px solid color-mix(in srgb, var(--primary-color) 40%, transparent);
        --mdc-icon-size: 18px;
    }
    @media (hover: hover) {
        .editor-item:not(.open) .editor-pick:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        }
        .editor-pick:hover .editor-chevron {
            color: var(--primary-text-color);
        }
        .editor-act:not(:disabled):hover {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            color: var(--primary-text-color);
        }
        .editor-add:hover {
            border-color: var(--secondary-text-color);
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .editor-chevron {
            transition: none;
        }
    }
`)();
