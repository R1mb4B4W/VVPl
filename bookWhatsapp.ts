export function generateWhatsappLink(
  phoneNumber: string,
  productName: string
) {
  const message = `Halo, saya ingin menyewa produk ${productName}`;
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
