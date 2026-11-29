export const siteConfig = {
  name: "MORNING BREW",
  tagline: "Wake Up. Slow Down. Brew Better.",
  address: "",
  coordinates: null,
  mapEmbedUrl: "",
  directionsUrl: "",
  openingHours: "",
  whatsappNumber: "",
  instagramUrl: "",
  email: "",
};
export function getWhatsappUrl(number = siteConfig.whatsappNumber) {
  const digits = number.replace(/\D/g, "");
  return digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent("Halo MORNING BREW, saya ingin bertanya tentang kedai dan menu kopi.")}`
    : null;
}
export function getDirectionsUrl(config = siteConfig) {
  if (config.directionsUrl) return config.directionsUrl;
  if (config.coordinates)
    return `https://www.google.com/maps/dir/?api=1&destination=${config.coordinates.lat},${config.coordinates.lng}`;
  if (config.address)
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(config.address)}`;
  return null;
}
