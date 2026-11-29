import { describe, expect, it } from "vitest";
import { filterProducts, products } from "@/data/products";
import { getDirectionsUrl, getWhatsappUrl, siteConfig } from "@/config/siteConfig";

describe("MORNING BREW menu prices", () => {
  it.each([
    ["Morning Latte", 25000],
    ["Brown Sugar Coffee", 28000],
    ["Caramel Macchiato", 30000],
    ["Spanish Latte", 28000],
    ["Vanilla Cold Brew", 27000],
    ["Matcha Cloud", 29000],
    ["Chocolate Cream", 26000],
    ["Butter Croissant", 22000],
  ])("%s costs Rp%s", (name, price) => {
    expect(products.find((product) => product.name === name)?.price).toBe(price);
  });
  it("All Coffee shows all eight showcase products", () => {
    expect(filterProducts("All Coffee")).toHaveLength(8);
  });
  it("Non Coffee includes only Matcha Cloud and Chocolate Cream", () => {
    expect(filterProducts("Non Coffee").map((product) => product.name)).toEqual([
      "Matcha Cloud",
      "Chocolate Cream",
    ]);
  });
  it("Pastries includes only Butter Croissant", () => {
    expect(filterProducts("Pastries").map((product) => product.name)).toEqual(["Butter Croissant"]);
  });
  it("Signature Coffee includes the three signature drinks", () => {
    expect(filterProducts("Signature Coffee").map((product) => product.name)).toEqual([
      "Brown Sugar Coffee",
      "Spanish Latte",
      "Vanilla Cold Brew",
    ]);
  });
});

describe("Unconfigured business details", () => {
  it("does not invent a location or directions", () => {
    expect(siteConfig.address).toBe("");
    expect(siteConfig.coordinates).toBe(null);
    expect(siteConfig.mapEmbedUrl).toBe("");
    expect(getDirectionsUrl()).toBe(null);
  });
  it("does not link to an invented WhatsApp number", () => {
    expect(getWhatsappUrl("")).toBe(null);
  });
  it("uses the configured WhatsApp number", () => {
    expect(getWhatsappUrl("+62 812 3456 7890")).toMatch(/^https:\/\/wa.me\/6281234567890\?text=/);
  });
});
