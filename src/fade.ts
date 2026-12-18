/**
 * A fade at the edge of a part that scrolls, where its content runs on past that edge: at the bottom while there is
 * more below, at the top once it has been scrolled down. A part whose content fits shows no fade. The fade is 24 px, but
 * never more than a quarter of the part, so a card held to its minimum still shows the row it is held to show. A card
 * can hide the scrollbar and leave the fade alone to show that there is more, as its `hide_scrollbar` option does. The
 * file is copied as it is between the cards, so it describes uses a card may not have, such as a sticky header's
 * `--fade-top-offset`.
 */
import { css } from "lit";
import type { ReactiveController, ReactiveControllerHost } from "lit";

/**
 * The fades, for the card's styles. A part with a header that stays at its top (`position: sticky`) sets
 * `--fade-top-offset` to the header's height, so the top fade starts under it. A followed part keeps what keyboard focus
 * scrolls into view clear of its fades.
 */
export const fadeStyles = css`
    .fades {
        --fade-length: min(24px, 25%);
        scroll-padding-block: calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)) var(--fade-length, 24px);
    }

    .fade-top {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px))
            ),
            linear-gradient(#000, #000);
    }

    .fade-bottom {
        mask-image: linear-gradient(to top, transparent, #000 var(--fade-length, 24px)), linear-gradient(#000, #000);
    }

    .fade-top.fade-bottom {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)),
                #000 calc(100% - var(--fade-length, 24px)),
                transparent
            ),
            linear-gradient(#000, #000);
    }

    /*
     * The fade stops short of the part's own scrollbar, which a second layer keeps whole. --look-bar is what the bar
     * takes, from look.ts, and nothing in a card without it.
     */
    .fade-top,
    .fade-bottom {
        mask-size:
            calc(100% - var(--look-bar, 0px)) 100%,
            var(--look-bar, 0px) 100%;
        mask-position:
            0 0,
            100% 0;
        mask-repeat: no-repeat;
    }

    /* Over the card's own scrollbar style, whatever its selector. */
    .scroll-hidden {
        scrollbar-width: none !important;
    }

    .scroll-hidden::-webkit-scrollbar {
        display: none;
    }
`;

/** Marks a part by where its content runs past its edges. A pixel to spare keeps rounding from showing a fade. */
function markFade(part: HTMLElement): void {
    const hidden = part.scrollHeight - part.clientHeight;
    part.classList.toggle("fade-top", hidden > 1 && part.scrollTop > 1);
    part.classList.toggle("fade-bottom", hidden > 1 && hidden - part.scrollTop > 1);
}

const onScroll = (event: Event) => markFade(event.currentTarget as HTMLElement);

/**
 * Follows a card's scrolling parts, given by `parts`, after every render and while they scroll, resize or their content
 * changes size without a render (a fold sliding open). A card's `parts` may give none, such as while the card isn't held
 * to a height, and nothing fades then. The parts hide their scrollbar while `hidesBar` says so. Coming back to the page,
 * the card's parts are followed again without waiting for a render, and leaving it lets them go.
 */
export class ScrollFade implements ReactiveController {
    /** Each followed part with the children whose size it watches. */
    private readonly followed = new Map<HTMLElement, Element[]>();
    private readonly resized =
        typeof ResizeObserver === "undefined"
            ? undefined
            : new ResizeObserver((entries) => {
                  for (const { target } of entries) {
                      const part = this.followed.has(target as HTMLElement) ? target : target.parentElement;
                      if (part && this.followed.has(part as HTMLElement)) {
                          markFade(part as HTMLElement);
                      }
                  }
              });

    constructor(
        private readonly host: ReactiveControllerHost & HTMLElement & { hasUpdated: boolean },
        private readonly parts: () => Iterable<HTMLElement>,
        private readonly hidesBar: () => boolean = () => false,
    ) {
        host.addController(this);
    }

    public hostConnected(): void {
        if (this.host.hasUpdated) {
            this.follow();
        }
    }

    public hostUpdated(): void {
        // A card can render after it has left the page, when its own disconnect code changes its state.
        if (this.host.isConnected) {
            this.follow();
        }
    }

    public hostDisconnected(): void {
        for (const part of [...this.followed.keys()]) {
            this.forget(part);
        }
    }

    private follow(): void {
        const hidesBar = this.hidesBar();
        const now = new Set(this.parts());
        for (const part of [...this.followed.keys()]) {
            if (!now.has(part)) {
                this.forget(part);
            }
        }
        for (const part of now) {
            if (!this.followed.has(part)) {
                part.addEventListener("scroll", onScroll, { passive: true });
                this.resized?.observe(part);
            }
            // Every time, as a render that binds the part's class attribute writes the whole attribute again.
            part.classList.add("fades");
            part.classList.toggle("scroll-hidden", hidesBar);
            // The children change between renders, so the ones watched are brought up to date each time.
            const before = this.followed.get(part) ?? [];
            const children = [...part.children];
            before.filter((child) => !children.includes(child)).forEach((child) => this.resized?.unobserve(child));
            children.filter((child) => !before.includes(child)).forEach((child) => this.resized?.observe(child));
            this.followed.set(part, children);
            markFade(part);
        }
    }

    private forget(part: HTMLElement): void {
        this.followed.get(part)?.forEach((child) => this.resized?.unobserve(child));
        this.followed.delete(part);
        part.removeEventListener("scroll", onScroll);
        this.resized?.unobserve(part);
        part.classList.remove("fades", "fade-top", "fade-bottom", "scroll-hidden");
    }
}
