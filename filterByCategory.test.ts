import { describe, it, expect } from "vitest";
import { filterByCategory } from "./filterByCategory";

describe("Filter By Category", () => {
  const products = [
    {
      id: 1,
      name: "Jack Wolfskin Texapore Shoes",
      category: "Shoes",
      price: 200000,
    },
    {
      id: 2,
      name: "The North Face Strombreak 2P",
      category: "Tent",
      price: 350000,
    },
    {
      id: 3,
      name: "Eiger Inferno Stove",
      category: "Cooking",
      price: 200000,
    },
    {
      id: 4,
      name: "Consina Kettle",
      category: "Cooking",
      price: 50000,
    },
  ];

  it("should return only Cooking category products", () => {
    const result = filterByCategory(products, "Cooking");

    expect(result).toEqual([
      {
        id: 3,
        name: "Eiger Inferno Stove",
        category: "Cooking",
        price: 200000,
      },
      {
        id: 4,
        name: "Consina Kettle",
        category: "Cooking",
        price: 50000,
      },
    ]);
  });

  it("should return empty array if category not found", () => {
    const result = filterByCategory(products, "Backpack");
    expect(result).toEqual([]);
  });
});
