import { describe, expect, it } from "vitest";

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
    wholeRows,
} from "../src/list-size";

describe("the card's size options", () => {
    it("names the removed options a configuration still has", () => {
        expect(removedOptions({ height_mode: "max", max_height: 300, rows: 5 })).toEqual(["height_mode", "max_height"]);
        expect(removedOptions({ height: 296, list_rows: 3 })).toEqual([]);
    });

    it("takes whole rows from the card's least up, or none", () => {
        expect(validRows({}, 4)).toBe(true);
        expect(validRows({ rows: null }, 4)).toBe(true);
        expect(validRows({ rows: 4 }, 4)).toBe(true);
        expect(validRows({ rows: 3 }, 4)).toBe(false);
        expect(validRows({ rows: 4.5 }, 4)).toBe(false);
    });

    it("takes a height in pixels from the least rows' height up", () => {
        expect(validHeight({}, 3)).toBe(true);
        expect(validHeight({ height: 184 }, 3)).toBe(true);
        expect(validHeight({ height: 183 }, 3)).toBe(false);
        expect(validHeight({ height: "296" as unknown as number }, 3)).toBe(false);
    });

    it("takes a list of one row or more", () => {
        expect(validListRows({ list_rows: 1 })).toBe(true);
        expect(validListRows({ list_rows: 0 })).toBe(false);
    });
});

describe("the card's height", () => {
    it("counts a row as 56 px and the gap between two as 8", () => {
        expect(rowsHeight(1)).toBe(56);
        expect(rowsHeight(5)).toBe(312);
        expect(wholeRows(312)).toBe(312);
        expect(wholeRows(313)).toBe(376);
        expect(listHeight({})).toBe(256);
        expect(listHeight({ list_rows: 2 })).toBe(128);
    });

    it("fills the cell when the layout tab sets rows, and is its own rows or height elsewhere", () => {
        expect(heightStyle({ rows: 6, grid_options: { rows: 5 } }, "grid")).toBe("height: 100%");
        expect(heightStyle({ rows: 6, grid_options: { rows: "auto" } }, "grid")).toBe("height: 376px");
        expect(heightStyle({ layout_options: { grid_rows: 4 } }, "grid")).toBe("height: 100%");
        expect(heightStyle({ grid_options: { rows: 5 } }, undefined)).toBe("");
        expect(heightStyle({ height: 296 }, undefined)).toBe("height: 296px");
        expect(heightStyle({ rows: 5, height: 296 }, undefined)).toBe("height: 312px");
        expect(heightStyle({}, "grid")).toBe("");
    });

    it("asks a sections view for the rows its own height takes", () => {
        expect(gridRows({})).toBeUndefined();
        expect(gridRows({ rows: 6 })).toBe(6);
        expect(gridRows({ height: 296 })).toBe(5);
    });

    it("counts a masonry view's units from the held height, or from a full list", () => {
        expect(cardSize({ rows: 5 })).toBe(7);
        expect(cardSize({ height: 296 })).toBe(6);
        expect(cardSize({ grid_options: { rows: 3 } })).toBe(4);
        expect(cardSize({})).toBe(9);
        expect(cardSize({ list_rows: 2 }, 1)).toBe(5);
    });

    it("ends a card that follows its content on a whole row, the spare going to a list that scrolls", () => {
        expect(filledHeights(90, 30, 256)).toEqual({ card: 120 });
        expect(filledHeights(90, 31, 256)).toEqual({ card: 184 });
        expect(filledHeights(90, 400, 256)).toEqual({ card: 376, list: 286 });
    });
});
