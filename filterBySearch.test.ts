import { describe, it, expect } from "vitest";
import { filterBySearch } from "./filterBySearch";

describe("Filter By Search", () => {
  const products = [
    {
      id: 1,
      name: "Jack Wolfskin Texapore Shoes",
      price: 200000,
    },
    {
      id: 2,
      name: "Eiger Inferno Stove",
      price: 200000,
    },
    {
      id: 3,
      name: "Eiger Valor Trekking Pole",
      price: 100000,
    },
    {
      id: 4,
      name: "Consina Kettle",
      price: 50000,
    },
  ];

  it("should return products that contain keyword 'eiger'", () => {
    const result = filterBySearch(products, "eiger");

    expect(result).toEqual([
      {
        id: 2,
        name: "Eiger Inferno Stove",
        price: 200000,
      },
      {
        id: 3,
        name: "Eiger Valor Trekking Pole",
        price: 100000,
      },
    ]);
  });

  it("should be case insensitive", () => {
    const result = filterBySearch(products, "EIGER");
    expect(result.length).toBe(2);
  });

  it("should return empty array if keyword not found", () => {
    const result = filterBySearch(products, "north face");
    expect(result).toEqual([]);
  });
});
