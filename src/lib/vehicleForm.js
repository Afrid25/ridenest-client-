// Owner er vehicle form ar API body er moddhe convert korar helper

// Textarea te prottek line e ekta image URL. Faka line bad
export function parseImageUrls(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

// API te ekhon shudhu ei host er image cholbe (next.config.mjs er remotePatterns er moto)
export const ALLOWED_IMAGE_HOST = "images.unsplash.com";

export function isAllowedImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === ALLOWED_IMAGE_HOST;
  } catch {
    return false;
  }
}

// Notun form er shuru er value
export const emptyVehicleValues = {
  category: "car",
  title: "",
  brand: "",
  location: "",
  description: "",
  year: "",
  pricePerDay: "",
  rentalModes: ["self_drive"],
  imageUrls: "",
};

// Edit e server er vehicle ke form er value banai
export function toFormValues(vehicle) {
  return {
    category: vehicle.category,
    title: vehicle.title,
    brand: vehicle.brand,
    location: vehicle.location,
    description: vehicle.description ?? "",
    year: vehicle.year,
    pricePerDay: vehicle.pricePerDay,
    rentalModes: vehicle.rentalModes,
    imageUrls: vehicle.images.join("\n"),
  };
}

// Form er value ke API body banai. Edit e category pathai na, karon oita pore bodlano jay na
export function toRequestBody(values, isEdit) {
  const body = {
    title: values.title,
    brand: values.brand,
    location: values.location,
    description: values.description,
    year: values.year,
    pricePerDay: values.pricePerDay,
    rentalModes: values.rentalModes,
    images: parseImageUrls(values.imageUrls),
  };
  return isEdit ? body : { category: values.category, ...body };
}
