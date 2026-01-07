export function filterBySearch(
  products: { name: string }[],
  keyword: string
) {
  return products.filter((product) =>
    product.name.toLowerCase().includes(keyword.toLowerCase())
  );
}
