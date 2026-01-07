export function filterByCategory(
  products: { category: string }[],
  category: string
) {
  return products.filter(
    (product) => product.category === category
  );
}
