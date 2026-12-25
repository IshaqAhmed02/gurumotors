export const business = {
  name: "Guru Motors & Tyres",
  phoneDisplay: "0422 941 204",
  phoneHref: "tel:+61422941204",
  email: "admin@gurumotorsandtyres.com.au",
  address: "Unit 7/13 Bonview Circuit, Truganina VIC 3029",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Unit+7%2F13+Bonview+Circuit%2C+Truganina+VIC+3029",
};

export type Service = {
  slug: string;
  title: string;
  priceAud?: number;
  description: string;
  detail: string;
  icon: "car" | "scan" | "wheel" | "settings" | "shield" | "wrench";
  number: string;
};

export const featuredServices: Service[] = [
  {
    slug: "vehicle-inspection",
    title: "Comprehensive Vehicle Inspection",
    description: "A check of safety systems, powertrain components and electronic controls.",
    detail: "The workshop can explain what the inspection covers for your vehicle and discuss any findings with you.",
    icon: "shield",
    number: "01",
  },
  {
    slug: "engine-diagnostics",
    title: "Engine Diagnostics",
    description: "Find out what’s behind a warning light or a change in how your engine runs.",
    detail: "Share the symptoms or warning lights you’ve noticed so the team can advise on the right diagnostic starting point.",
    icon: "scan",
    number: "02",
  },
  {
    slug: "wheel-alignment",
    title: "Wheel Alignment",
    description: "Get help with uneven tyre wear, steering feel or a car that pulls to one side.",
    detail: "Describe the way the vehicle handles and any uneven tyre wear when requesting an appointment.",
    icon: "wheel",
    number: "03",
  },
];

export const servicePackages: Service[] = [
  {
    slug: "comprehensive-diagnostic-assessment",
    title: "Comprehensive Diagnostic Assessment",
    priceAud: 149,
    description: "A mechanical and electronic assessment to investigate faults and identify issues that may need attention.",
    detail: "Share any warning lights or symptoms with the workshop so the team can confirm what the assessment will cover.",
    icon: "scan",
    number: "04",
  },
  {
    slug: "preventive-maintenance-package",
    title: "Preventive Maintenance Package",
    priceAud: 289,
    description: "Scheduled fluid changes, filter replacement and a safety check.",
    detail: "Let the workshop know your vehicle’s make, model, year and service history so the team can confirm what maintenance is due.",
    icon: "wrench",
    number: "05",
  },
  {
    slug: "advanced-engine-calibration",
    title: "Advanced Engine Calibration",
    priceAud: 349,
    description: "Calibration of ignition, fuel injection and emission controls.",
    detail: "Ask the workshop whether calibration is suitable for your vehicle and which systems the work would cover.",
    icon: "settings",
    number: "06",
  },
];

const generalCarService: Service = {
  slug: "general-car-service",
  title: "General Car Service",
  description: "A starting point for keeping your car ready for everyday driving.",
  detail: "Tell us about your vehicle and what it needs. We’ll help you work out the right service and confirm the scope before any work begins.",
  icon: "car",
  number: "07",
};

export const workshopServices = [generalCarService, ...featuredServices];
export const services = [...workshopServices, ...servicePackages];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function createRequestEmail(serviceTitles: string[], details?: string) {
  const subject = "Service request — Guru Motors & Tyres";
  const list = serviceTitles.length
    ? serviceTitles.map((title) => `• ${title}`).join("\n")
    : "• Please help me choose the right service";
  const body = [
    "Hi Guru Motors & Tyres,",
    "",
    "I’d like to ask about:",
    list,
    "",
    details ? `Details: ${details}` : "Vehicle make/model: ",
    "Preferred date/time: ",
    "Name: ",
    "Phone: ",
    "",
    "Please let me know the next steps and confirm pricing.",
  ].join("\n");
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
