import { describe, expect, it } from "vitest";
import { CSSResult, render } from "lit";

import * as look from "../src/look";

const fragments = Object.entries(look).filter((entry): entry is [string, CSSResult] => entry[1] instanceof CSSResult);

/** Every selector of a fragment's rules, the at-rules around them left out. */
function selectors(fragment: CSSResult): string[] {
    const text = fragment.cssText.replace(/\/\*[\s\S]*?\*\//g, "");
    return [...text.matchAll(/([^{}]+)\{/g)]
        .map((match) => match[1].trim())
        .filter((prelude) => !prelude.startsWith("@"))
        .flatMap((prelude) => prelude.split(",").map((selector) => selector.trim()));
}

describe("the shared look", () => {
    it("has fragments to check", () => {
        expect(fragments.length).toBeGreaterThan(0);
    });

    // A card uses the short names for parts of its own, so a shared rule on one would restyle them.
    it.each(fragments)("%s styles only classes that start with look-", (_name, fragment) => {
        for (const selector of selectors(fragment)) {
            const classes = selector.match(/\.[A-Za-z_][\w-]*/g) ?? [];
            expect(classes.length, selector).toBeGreaterThan(0);
            expect(
                classes.filter((name) => !name.startsWith(".look-") && name !== ".on"),
                selector,
            ).toEqual([]);
            expect(selector.trimStart().startsWith(".look-"), selector).toBe(true);
        }
    });

    it("measures what a scrollbar takes", () => {
        const host = document.createElement("div");
        const scroller = document.createElement("div");
        Object.defineProperty(scroller, "offsetWidth", { value: 300 });
        Object.defineProperty(scroller, "clientWidth", { value: 296 });
        look.markBar(host, scroller);
        expect(host.style.getPropertyValue("--look-bar")).toBe("4px");
        look.markBar(host, null);
        expect(host.style.getPropertyValue("--look-bar")).toBe("0px");
    });

    it("scrolls a part that opened under the edge into view, as far as the line that opened it allows", () => {
        const part = (top: number, bottom: number): HTMLElement => {
            const element = document.createElement("div");
            element.getBoundingClientRect = () => ({ top, bottom }) as DOMRect;
            return element;
        };
        const scrolled = (first: HTMLElement, last: HTMLElement): number | undefined => {
            const scroller = part(100, 300);
            let by: number | undefined;
            scroller.scrollBy = ((options: ScrollToOptions) => (by = options.top)) as typeof scroller.scrollBy;
            look.revealIn(scroller, first, last);
            return by;
        };
        // It ends 60 px under the edge and its opener is 150 px from the top: down by the 60.
        expect(scrolled(part(250, 280), part(280, 360))).toBe(60);
        // Taller than the scroller: only until its opener is at the top.
        expect(scrolled(part(140, 170), part(170, 500))).toBe(40);
        // All of it shows already.
        expect(scrolled(part(120, 150), part(150, 290))).toBeUndefined();
    });
});

describe("measureLine", () => {
    // happy-dom lays nothing out, so each part's widths are set as a browser would give them.
    function line(widths: Record<string, [scroll: number, client: number]>, label = true): ParentNode {
        const root = document.createElement("div");
        root.innerHTML = `<span class="look-line-main">Main</span>
            <span class="look-line-rest"><span class="look-rest-long">in words</span><span class="look-rest-short"><span>1</span></span></span>
            ${label ? `<span class="look-line-label">Label</span>` : ""}`;
        for (const [name, [scroll, client]] of Object.entries(widths)) {
            const part = root.querySelector<HTMLElement>(`.${name}`)!;
            Object.defineProperty(part, "scrollWidth", { value: scroll });
            Object.defineProperty(part, "clientWidth", { value: client });
            Object.defineProperty(part, "offsetWidth", { value: client });
        }
        return root;
    }
    const drawn = { rest: "words", label: true } as const;

    it("says the rest in words while they fit, then as icons, then not at all", () => {
        expect(look.measureLine(line({ "look-rest-long": [80, 100] }), drawn).rest).toBe("words");
        expect(look.measureLine(line({ "look-rest-long": [120, 100], "look-rest-short": [20, 100] }), drawn).rest).toBe("icons");
        expect(look.measureLine(line({ "look-rest-long": [120, 10], "look-rest-short": [20, 10] }), drawn).rest).toBe("none");
    });

    it("drops the button's text when the main text is cut", () => {
        expect(look.measureLine(line({ "look-line-main": [200, 150], "look-line-label": [60, 60] }), drawn).label).toBe(false);
        expect(look.measureLine(line({ "look-line-main": [150, 150], "look-line-label": [60, 60] }), drawn).label).toBe(true);
    });

    it("gives the text back only once the rest has room for it and the button around it, measured on the hidden text each time", () => {
        const dropped = { rest: "words", label: false } as const;
        const at = (rest: number, label: number) =>
            look.measureLine(
                line({ "look-line-main": [100, 100], "look-line-rest": [rest, rest], "look-line-label": [label, label] }),
                dropped,
            ).label;
        // The text and what the button adds around it.
        expect(at(83, 60)).toBe(false);
        expect(at(84, 60)).toBe(true);
        // A longer text, such as Stop queue in Update all's place, needs more.
        expect(at(84, 90)).toBe(false);
    });

    it("keeps the text dropped while the main text is still cut, whatever room the rest has", () => {
        const root = line({ "look-line-main": [200, 150], "look-line-rest": [300, 300], "look-line-label": [60, 60] });
        expect(look.measureLine(root, { rest: "words", label: false }).label).toBe(false);
    });

    it("starts a button that comes back with its text, once there was none", () => {
        expect(look.measureLine(line({}, false), { rest: "words", label: false }).label).toBe(true);
    });
});

describe("lineRest", () => {
    const drawn = (parts: look.LinePart[]) => {
        const root = document.createElement("div");
        render(look.lineRest(parts, { rest: "words", label: true }), root);
        const text = (selector: string) => root.querySelector(selector)?.textContent?.replace(/\s+/g, " ").trim();
        return { root, long: text(".look-rest-long"), short: [...root.querySelectorAll(".look-rest-short > *")] };
    };

    it("says the parts in words, joined by dots, with an icon-only part first", () => {
        const { root, long } = drawn([{ long: "4 up to date" }, { icon: "mdi:alert" }, { long: "Firmware 2.0" }]);
        expect(long).toBe("4 up to date · Firmware 2.0");
        expect(root.querySelector(".look-rest-long")?.firstElementChild?.getAttribute("icon")).toBe("mdi:alert");
    });

    it("leaves minor parts and parts without an icon out of the icons, and gives the rest their counts", () => {
        const { short } = drawn([
            { long: "names only" },
            { long: "12 projects", icon: "mdi:folder", short: 12, minor: true },
            { long: "3 unreachable", icon: "mdi:lan-disconnect", short: 3 },
            { icon: "mdi:alert" },
        ]);
        expect(
            short.map((item) => [
                item.querySelector("ha-icon")?.getAttribute("icon") ?? item.getAttribute("icon"),
                item.textContent?.trim(),
            ]),
        ).toEqual([
            ["mdi:lan-disconnect", "3"],
            ["mdi:alert", ""],
        ]);
    });
});
