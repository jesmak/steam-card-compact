import { afterEach, describe, expect, it, vi } from "vitest";
import { CSSResult, render } from "lit";

import * as parts from "../src/editor-parts";
import { dropdown, editorList, helperOf, hiddenOf, listRowsField, shownOf, typedOnly, Typing, TYPING_MS } from "../src/editor-parts";

const fragments = Object.entries(parts).filter((entry): entry is [string, CSSResult] => entry[1] instanceof CSSResult);

/** Every selector of a fragment's rules, the at-rules around them left out. */
function selectors(fragment: CSSResult): string[] {
    const text = fragment.cssText.replace(/\/\*[\s\S]*?\*\//g, "");
    return [...text.matchAll(/([^{}]+)\{/g)]
        .map((match) => match[1].trim())
        .filter((prelude) => !prelude.startsWith("@"))
        .flatMap((prelude) => prelude.split(",").map((selector) => selector.trim()));
}

const texts: Record<string, string> = {
    "editor.layout_full": "Full",
    "editor.list_rows_helper": "Rows",
    "editor.title_helper": "Left empty, {title}.",
};
const text = (key: string) => texts[key] ?? key;

describe("the editors' shared parts", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("has style fragments to check", () => {
        expect(fragments.length).toBeGreaterThan(0);
    });

    // An editor uses the short names for parts of its own, so a shared rule on one would restyle them.
    it.each(fragments)("%s styles only classes that start with editor-", (_name, fragment) => {
        for (const selector of selectors(fragment)) {
            const classes = selector.match(/\.[A-Za-z_][\w-]*/g) ?? [];
            expect(classes.length, selector).toBeGreaterThan(0);
            expect(
                classes.filter((name) => !name.startsWith(".editor-") && ![".open", ".nested"].includes(name)),
                selector,
            ).toEqual([]);
            expect(selector.trimStart().startsWith(".editor-"), selector).toBe(true);
        }
    });

    it("finds a helper only where the card has a text for it", () => {
        expect(helperOf(text, "list_rows")).toBe("Rows");
        expect(helperOf(text, "icon")).toBeUndefined();
        expect(helperOf(text, "title", "Feeds")).toBe("Left empty, Feeds.");
    });

    it("makes a dropdown required, its values labelled by the card", () => {
        expect(dropdown("layout", ["full"], text)).toEqual({
            name: "layout",
            required: true,
            selector: { select: { mode: "dropdown", options: [{ value: "full", label: "Full" }] } },
        });
    });

    it("leaves the list's height out while the card is held", () => {
        expect(listRowsField(true)).toEqual([]);
        expect(listRowsField(false).map((field) => field.name)).toEqual(["list_rows"]);
    });

    it("ticks the parts offered that aren't hidden", () => {
        expect(shownOf(["a", "b", "c"], ["b", "x"])).toEqual(["a", "c"]);
        expect(shownOf(["a"], undefined)).toEqual(["a"]);
    });

    it("hides the parts left unticked, and keeps those of other layouts as they were", () => {
        const all = ["a", "b", "c", "d"];
        expect(hiddenOf(all, ["a", "b"], ["a"], ["d"])).toEqual(["b", "d"]);
        expect(hiddenOf(all, ["a", "b"], ["a", "b"], undefined)).toEqual([]);
        expect(hiddenOf(all, ["b", "a"], [], ["c"])).toEqual(["a", "b", "c"]);
    });

    it("tells a typed change from a chosen one", () => {
        expect(typedOnly({ title: "ab" }, { title: "a" }, ["title"])).toBe(true);
        expect(typedOnly({ title: "ab", layout: "line" }, { title: "a" }, ["title"])).toBe(false);
        expect(typedOnly({ title: "a" }, { title: "a" }, ["title"])).toBe(false);
        expect(typedOnly(undefined, { title: "a" }, ["title"])).toBe(true);
    });

    it("sends a typed change once typing pauses, a chosen one at once, and what was typed on leaving a field", () => {
        vi.useFakeTimers();
        const host = document.createElement("div");
        const send = vi.fn();
        const typing = new Typing(host, send);
        typing.changed(true);
        typing.changed(true);
        expect(send).not.toHaveBeenCalled();
        vi.advanceTimersByTime(TYPING_MS);
        expect(send).toHaveBeenCalledTimes(1);
        typing.changed(true);
        typing.changed(false);
        expect(send).toHaveBeenCalledTimes(2);
        vi.advanceTimersByTime(TYPING_MS);
        expect(send).toHaveBeenCalledTimes(2);
        typing.changed(true);
        host.dispatchEvent(new FocusEvent("focusout"));
        expect(send).toHaveBeenCalledTimes(3);
        host.dispatchEvent(new FocusEvent("focusout"));
        expect(send).toHaveBeenCalledTimes(3);
    });

    it("draws a list with its count, an open item's settings and no chevron on a nested list", () => {
        const host = document.createElement("div");
        const toggle = vi.fn();
        const item = (open: boolean) => ({
            icon: "mdi:server",
            title: "Host",
            sub: "On it",
            open,
            toggle,
            tools: parts.editorTools(0, 1, { up: "Up", down: "Down", remove: "Remove" }, vi.fn(), vi.fn()),
            form: () => parts.editorTools(0, 1, { up: "Up", down: "Down", remove: "Remove" }, vi.fn(), vi.fn()),
        });
        render(editorList([item(true), item(false)], { heading: "Machines", none: "None", add: "Add" }, vi.fn()), host);
        expect(host.querySelector(".editor-heading span")?.textContent).toBe("2");
        expect(host.querySelectorAll(".editor-item-form")).toHaveLength(1);
        expect(host.querySelectorAll(".editor-chevron")).toHaveLength(2);
        expect(host.querySelector<HTMLButtonElement>(".editor-act")?.disabled).toBe(true);
        host.querySelector<HTMLButtonElement>(".editor-pick")?.click();
        expect(toggle).toHaveBeenCalledTimes(1);

        render(editorList([], { heading: "Devices", none: "None", add: "Add" }, vi.fn(), { nested: true }), host);
        expect(host.querySelector(".editor-none")?.textContent).toBe("None");
        render(editorList([item(false)], { heading: "Devices", none: "None", add: "Add" }, vi.fn(), { nested: true }), host);
        expect(host.querySelector(".editor-chevron")).toBeNull();
    });
});
