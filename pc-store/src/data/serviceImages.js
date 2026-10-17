// High-resolution Unsplash photos, delivered responsively by the Unsplash image CDN.
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=82`;

const images = {
  build: {
    "install-cpu": photo("photo-1698440050363-1697e5f0277c"),
    "install-motherboard": photo("photo-1760708528862-c07b820354c6"),
    "install-ram": photo("photo-1754928338671-f6acf67d2d89"),
    "install-psu": photo("photo-1662037592536-45692eed7ab0"),
    "install-case": photo("photo-1658673641037-78e7b9d510ab"),
    "full-build": photo("photo-1662037592536-45692eed7ab0"),
    "cable-routing": photo("photo-1632749042303-7f7a18ed6ff0"),
    "install-ssd": photo("photo-1760708528862-c07b820354c6"),
    "install-second-storage": photo("photo-1698440050363-1697e5f0277c"),
    "install-air-cooler": photo("photo-1662037592536-45692eed7ab0"),
    "install-liquid-cooler": photo("photo-1632749042303-7f7a18ed6ff0"),
    "install-case-fans": photo("photo-1754928338671-f6acf67d2d89"),
    "fan-controller": photo("photo-1658673641037-78e7b9d510ab"),
    "install-gpu": photo("photo-1754928338671-f6acf67d2d89"),
    "gpu-support-bracket": photo("photo-1760708528862-c07b820354c6"),
    "gpu-upgrade": photo("photo-1662037592536-45692eed7ab0"),
  },
  repair: {
    "deep-cleaning": photo("photo-1662037592536-45692eed7ab0"),
    "dust-cleaning": photo("photo-1573053986275-840ffc7cc685"),
    "thermal-paste": photo("photo-1698440050363-1697e5f0277c"),
    "thermal-pads": photo("photo-1698440050363-1697e5f0277c"),
    "cable-management": photo("photo-1632749042303-7f7a18ed6ff0"),
    "fan-cleaning": photo("photo-1573053986275-840ffc7cc685"),
    "external-polish": photo("photo-1658673641037-78e7b9d510ab"),
    "keyboard-cleaning": photo("photo-1632749042303-7f7a18ed6ff0"),
    sanitizing: photo("photo-1658673641037-78e7b9d510ab"),
    "screen-cleaning": photo("photo-1632749042303-7f7a18ed6ff0"),
    diagnosis: photo("photo-1698440050363-1697e5f0277c"),
    overheating: photo("photo-1662037592536-45692eed7ab0"),
    performance: photo("photo-1760708528862-c07b820354c6"),
    "stress-test": photo("photo-1658673641037-78e7b9d510ab"),
    "psu-check": photo("photo-1662037592536-45692eed7ab0"),
    "storage-check": photo("photo-1760708528862-c07b820354c6"),
    "pre-purchase-check": photo("photo-1754928338671-f6acf67d2d89"),
    "battery-check": photo("photo-1632749042303-7f7a18ed6ff0"),
    "power-consumption": photo("photo-1698440050363-1697e5f0277c"),
    "network-check": photo("photo-1658673641037-78e7b9d510ab"),
    "windows-issues": photo("photo-1632749042303-7f7a18ed6ff0"),
    drivers: photo("photo-1698440050363-1697e5f0277c"),
    format: photo("photo-1760708528862-c07b820354c6"),
    bsod: photo("photo-1632749042303-7f7a18ed6ff0"),
    "boot-issues": photo("photo-1760708528862-c07b820354c6"),
    "bios-issues": photo("photo-1698440050363-1697e5f0277c"),
    "sound-issues": photo("photo-1658673641037-78e7b9d510ab"),
    "network-repair": photo("photo-1658673641037-78e7b9d510ab"),
    "data-recovery": photo("photo-1760708528862-c07b820354c6"),
    "virus-removal": photo("photo-1632749042303-7f7a18ed6ff0"),
    "usb-repair": photo("photo-1698440050363-1697e5f0277c"),
    "windows-activation": photo("photo-1632749042303-7f7a18ed6ff0"),
  },
};

export function getServiceImage(source, serviceId) {
  return images[source]?.[serviceId] || images.build["full-build"];
}

export function getServiceImageSet(source, serviceId) {
  const image = getServiceImage(source, serviceId);
  return [480, 900, 1400]
    .map((width) => `${image.replace("w=900", `w=${width}`)} ${width}w`)
    .join(", ");
}
