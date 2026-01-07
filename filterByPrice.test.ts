import { describe, it, expect } from "vitest";
import { filterByPrice } from "./filterByPrice";

describe("Filter By Price", () => {
  const products = [
    { id: 1, name: "Tenda", price: 150000 },
    { id: 2, name: "Carrier", price: 250000 },
    { id: 3, name: "Sleeping Bag", price: 350000 },
    { id: 4, name: "Matras", price: 450000 },
  ];

  it("should return products between 200000 and 400000", () => {
    const result = filterByPrice(products, 200000, 400000);

    expect(result).toEqual([
      { id: 2, name: "Carrier", price: 250000 },
      { id: 3, name: "Sleeping Bag", price: 350000 },
    ]);
  });

  it("should return empty array if no product matches", () => {
    const result = filterByPrice(products, 500000, 600000);
    expect(result).toEqual([]);
  });
});
