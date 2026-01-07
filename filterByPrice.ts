export function filterByPrice(
  products: { price: number }[],
  min: number,
  max: number
) {
  return products.filter(
    (item) => item.price >= min && item.price <= max
  );
}
