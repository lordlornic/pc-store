// Clear, locally bundled SVG illustrations on a clean white canvas.
// SVGs stay sharp on every screen and do not depend on external image hosts.
const illustrationByService = {
  build: {
    "install-cpu": "cpu",
    "install-motherboard": "motherboard",
    "install-ram": "memory",
    "install-psu": "power-supply",
    "install-case": "pc-case",
    "full-build": "pc-case",
    "cable-routing": "cables",
    "install-ssd": "storage",
    "install-second-storage": "storage",
    "install-air-cooler": "cooling",
    "install-liquid-cooler": "cooling",
    "install-case-fans": "cooling",
    "fan-controller": "cooling",
    "install-gpu": "graphics-card",
    "gpu-support-bracket": "graphics-card",
    "gpu-upgrade": "graphics-card",
  },
  repair: {
    "deep-cleaning": "cleaning",
    "dust-cleaning": "cleaning",
    "thermal-paste": "thermal-paste",
    "thermal-pads": "thermal-paste",
    "cable-management": "cables",
    "fan-cleaning": "cooling",
    "external-polish": "cleaning",
    "keyboard-cleaning": "keyboard",
    sanitizing: "cleaning",
    "screen-cleaning": "screen",
    diagnosis: "diagnostics",
    overheating: "cooling",
    performance: "diagnostics",
    "stress-test": "diagnostics",
    "psu-check": "power-supply",
    "storage-check": "storage",
    "pre-purchase-check": "diagnostics",
    "battery-check": "diagnostics",
    "power-consumption": "power-supply",
    "network-check": "network",
    "windows-issues": "software",
    drivers: "software",
    format: "software",
    bsod: "software",
    "boot-issues": "software",
    "bios-issues": "motherboard",
    "sound-issues": "diagnostics",
    "network-repair": "network",
    "data-recovery": "storage",
    "virus-removal": "software",
    "usb-repair": "motherboard",
    "windows-activation": "software",
  },
};

export function getServiceImage(source, serviceId) {
  const illustration = illustrationByService[source]?.[serviceId] || "pc-case";
  return `/images/services/${illustration}.svg`;
}

