import { describe, expect, it } from "vitest";
import { CSSResult, render } from "lit";

import * as look from "../src/look";

const fragments = Object.entries(look).filter((entry): entry is [string, CSSResult] => entry[1] instanceof CSSResult);

/** Every selector of a fragment's rules, the at-rules around them left out. */
function selectors(fragment: CSSResult): string[] {
    const text = fragment.cssText.replace(/\/\*[\s\S]*?\*\//g, "");
    return [...text.matchAll(/([^{}]+)\{/g)]
        .map((match) => match[1].trim())
        .filter((prelude) => !prelude.startsWith("@") && !/^(from|to|[\d.]+%)$/.test(prelude))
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

describe("placeDialog", () => {
    const place = (line: { left: number; top: number; width: number; height: number }, height: number) => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const anchor = document.createElement("div");
        anchor.getBoundingClientRect = () =>
            ({ ...line, right: line.left + line.width, bottom: line.top + line.height, x: line.left, y: line.top }) as DOMRect;
        const dialog = document.createElement("div");
        Object.defineProperty(dialog, "offsetHeight", { value: height });
        look.placeDialog(dialog, anchor);
        return [dialog.style.left, dialog.style.top, dialog.style.width];
    };

    it("lies over the line, from its top, as wide as it", () => {
        expect(place({ left: 100, top: 200, width: 400, height: 56 }, 300)).toEqual(["100px", "200px", "400px"]);
    });

    it("is never narrower than 320 px, and stays inside the window", () => {
        expect(place({ left: 850, top: 200, width: 140, height: 56 }, 300)).toEqual(["672px", "200px", "320px"]);
    });

    it("ends at the line's bottom where there is no room under it", () => {
        expect(place({ left: 100, top: 700, width: 400, height: 56 }, 300)).toEqual(["100px", "456px", "400px"]);
    });
});

describe("messages", () => {
    function drawn(template: ReturnType<typeof look.problem>) {
        const host = document.createElement("div");
        render(template, host);
        return host;
    }
    const classes = (host: HTMLElement) => [...host.querySelector(".look-message")!.classList];

    it("has a problem in the middle and an empty card's text at the top left", () => {
        expect(classes(drawn(look.problem("unavailable", "Not available")))).toEqual(["look-message", "look-middle"]);
        expect(classes(drawn(look.problem("setup", "Select", { beside: true })))).toEqual(["look-message", "look-middle", "look-beside"]);
        expect(classes(drawn(look.nothingToShow("mdi:bus-clock", "Nothing")))).toEqual(["look-message"]);
        expect(classes(drawn(look.nothingToShow("mdi:chart-line", "No data", { middle: true })))).toEqual(["look-message", "look-middle"]);
    });

    it("has the IDs behind a button only when there are some", () => {
        expect(drawn(look.problem("missing", "Not found")).querySelector("button")).toBeNull();
        const host = drawn(look.problem("missing", "Not found", { ids: ["sensor.one", "sensor.two"] }));
        expect(host.querySelector(".look-message-words")!.textContent).toBe("Not found");
        expect(host.querySelector("button")!.getAttribute("aria-label")).toBe("sensor.one, sensor.two");
        expect([...host.querySelectorAll(".look-ids > div")].map((each) => each.textContent)).toEqual(["sensor.one", "sensor.two"]);
    });

    describe("the IDs' popup", () => {
        function popup() {
            const host = drawn(look.idsInfo(["sensor.one"]));
            const button = host.querySelector("button")!;
            const box = host.querySelector<HTMLElement>(".look-ids")!;
            let open = false;
            // The tests' DOM has no popovers.
            box.togglePopover = ((force: boolean) => {
                if (open !== force) {
                    open = force;
                    box.dispatchEvent(Object.assign(new Event("beforetoggle"), { newState: force ? "open" : "closed" }));
                }
                return open;
            }) as typeof box.togglePopover;
            const point = (type: string, pointerType = "mouse") => button.dispatchEvent(Object.assign(new Event(type), { pointerType }));
            return { button, box, point, isOpen: () => open };
        }

        it("is open while the pointer is on the button", () => {
            const { point, isOpen } = popup();
            point("pointerenter");
            expect(isOpen()).toBe(true);
            point("pointerleave");
            expect(isOpen()).toBe(false);
        });

        it("stays once clicked, and goes with the next click", () => {
            const { button, point, isOpen } = popup();
            point("pointerenter");
            button.click();
            point("pointerleave");
            expect(isOpen()).toBe(true);
            button.click();
            expect(isOpen()).toBe(false);
        });

        it("opens by a tap, not by the finger's touch", () => {
            const { button, point, isOpen } = popup();
            point("pointerenter", "touch");
            expect(isOpen()).toBe(false);
            button.click();
            point("pointerleave", "touch");
            expect(isOpen()).toBe(true);
        });

        it("goes when the page scrolls or the browser closes it, and is then no longer pinned", () => {
            const { button, box, isOpen } = popup();
            button.click();
            window.dispatchEvent(new Event("scroll"));
            expect(isOpen()).toBe(false);
            expect(button.classList.contains("look-pinned")).toBe(false);
            button.click();
            box.togglePopover(false);
            expect(button.classList.contains("look-pinned")).toBe(false);
        });
    });
});

describe("segments", () => {
    const choices = [
        { value: "day", name: "Day", icon: "mdi:calendar-today" },
        { value: "year", name: "Whole year", icon: "mdi:calendar", count: "12", warns: true },
    ];

    /** A control as wide as given, with its names and counts measured as 6 px a letter. */
    function control(width: number, chosen = "day", pick: (value: string) => void = () => {}) {
        const host = document.createElement("div");
        render(look.segments(choices, chosen, pick), host);
        const row = host.querySelector<HTMLElement>(".look-segments")!;
        Object.defineProperty(row, "clientWidth", { value: width, configurable: true });
        for (const name of host.querySelectorAll(".look-segment-name")) {
            Object.defineProperty(name, "scrollWidth", { value: name.textContent!.length * 6 });
        }
        for (const count of host.querySelectorAll(".look-segment-count")) {
            Object.defineProperty(count, "offsetWidth", { value: count.textContent!.length * 6 });
        }
        look.fitSegments(host);
        return { host, row, shown: () => row.className, all: [...host.querySelectorAll<HTMLElement>(".look-segment")] };
    }

    it("marks the chosen one and picks another", () => {
        const picked: string[] = [];
        const { all } = control(400, "day", (value) => picked.push(value));
        expect(all.map((each) => each.getAttribute("aria-pressed"))).toEqual(["true", "false"]);
        expect(all.map((each) => each.getAttribute("aria-label"))).toEqual(["Day", "Whole year 12"]);
        all[1].click();
        expect(picked).toEqual(["year"]);
    });

    // The widest is "Whole year" and its count: 60 * 1.04 + 12 + 4 = 78.4 px, 98.4 with the icon, and 12 of padding.
    it("shows icons and names while both fit, then names, then icons with the names as tooltips", () => {
        expect(control(221).shown()).toBe("look-segments");
        expect(control(220).shown()).toBe("look-segments look-names");
        expect(control(181).shown()).toBe("look-segments look-names");
        const narrow = control(180);
        expect(narrow.shown()).toBe("look-segments look-icons");
        expect(narrow.all.map((each) => each.title)).toEqual(["Day", "Whole year"]);
    });

    it("goes back to the names when there is room again, without a render", () => {
        const { host, row, shown, all } = control(180);
        Object.defineProperty(row, "clientWidth", { value: 400 });
        look.fitSegments(host);
        expect(shown()).toBe("look-segments");
        expect(all[0].title).toBe("");
    });
});
