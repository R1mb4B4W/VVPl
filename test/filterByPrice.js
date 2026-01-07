function filterByPrice(products, minPrice, maxPrice) {
  return products.filter(product => {
    return product.price >= minPrice && product.price <= maxPrice;
  });
}

module.exports = filterByPrice;


const filterByPrice = require('./filterByPrice');

describe('Filter products by price', () => {
  const products = [
    { id: 1, name: 'Tenda', price: 150000 },
    { id: 2, name: 'Carrier', price: 250000 },
    { id: 3, name: 'Sleeping Bag', price: 350000 },
    { id: 4, name: 'Matras', price: 450000 },
  ];

  test('should return products with price between 200000 and 400000', () => {
    const result = filterByPrice(products, 200000, 400000);

    expect(result).toEqual([
      { id: 2, name: 'Carrier', price: 250000 },
      { id: 3, name: 'Sleeping Bag', price: 350000 },
    ]);
  });

  test('should return empty array if no products match price range', () => {
    const result = filterByPrice(products, 500000, 600000);
    expect(result).toEqual([]);
  });

  test('should include products equal to min and max price', () => {
    const result = filterByPrice(products, 150000, 250000);

    expect(result).toEqual([
      { id: 1, name: 'Tenda', price: 150000 },
      { id: 2, name: 'Carrier', price: 250000 },
    ]);
  });
});
