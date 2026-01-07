import { describe, it, expect } from "vitest";
import { generateWhatsappLink } from "./bookWhatsapp";

describe("Book on WhatsApp", () => {
  it("should generate correct WhatsApp booking link", () => {
    const phoneNumber = "628123456789";
    const productName = "Jack Wolfskin Texapore Shoes";

    const result = generateWhatsappLink(phoneNumber, productName);

    expect(result).toBe(
      "https://wa.me/628123456789?text=Halo%2C%20saya%20ingin%20menyewa%20produk%20Jack%20Wolfskin%20Texapore%20Shoes"
    );
  });
});
