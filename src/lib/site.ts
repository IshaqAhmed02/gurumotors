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
  eyebrow: string;
  description: string;
  detail: string;
  icon: "car" | "scan" | "disc" | "wheel" | "battery" | "snow" | "oil" | "settings" | "shield" | "wrench";
  number: string;
};

export const services: Service[] = [
  {
    slug: "general-car-service",
    title: "General car service",
    eyebrow: "Routine care",
    description: "A practical starting point for keeping your car ready for everyday driving.",
    detail: "Tell us about your vehicle and what it needs. We’ll help you work out the right service and confirm the scope before any work begins.",
    icon: "car",
    number: "01",
  },
  {
    slug: "vehicle-inspection",
    title: "Vehicle inspection",
    eyebrow: "Know where you stand",
    description: "A closer look at the systems that matter to your vehicle’s condition and safety.",
    detail: "An inspection can help build a clearer picture of your vehicle’s condition. Ask the team to confirm the exact checklist for your vehicle.",
    icon: "shield",
    number: "02",
  },
  {
    slug: "engine-diagnostics",
    title: "Engine diagnostics",
    eyebrow: "Find the cause",
    description: "Get a clearer picture when a warning light appears or your car does not feel right.",
    detail: "Share the symptoms or warning lights you’ve noticed so the team can advise on the right diagnostic starting point.",
    icon: "scan",
    number: "03",
  },
  {
    slug: "wheel-alignment",
    title: "Wheel alignment",
    eyebrow: "Drive straight",
    description: "Talk to the team about steering feel, uneven tyre wear or a car that pulls to one side.",
    detail: "Describe the way the vehicle handles and any uneven tyre wear when requesting an appointment.",
    icon: "wheel",
    number: "04",
  },
  {
    slug: "brake-service",
    title: "Brake service",
    eyebrow: "Stop with confidence",
    description: "A service path for brake concerns, inspections and repairs.",
    detail: "Tell the team about noises, vibration, pedal feel or any other concern so they can advise on an inspection.",
    icon: "disc",
    number: "05",
  },
  {
    slug: "tyre-services",
    title: "Tyre services",
    eyebrow: "Grip matters",
    description: "Support for tyre concerns and the part of the car that meets the road.",
    detail: "Ask the team which tyre work and brands are available for your vehicle.",
    icon: "wheel",
    number: "06",
  },
  {
    slug: "oil-change",
    title: "Oil change",
    eyebrow: "Essential maintenance",
    description: "Keep routine engine maintenance on your radar.",
    detail: "Oil and filter requirements depend on your vehicle, so the team should confirm the right specification and quote.",
    icon: "oil",
    number: "07",
  },
  {
    slug: "battery-service",
    title: "Battery service",
    eyebrow: "Reliable starts",
    description: "Ask about battery checks when starting becomes unpredictable.",
    detail: "Describe any slow starts or electrical symptoms when you get in touch.",
    icon: "battery",
    number: "08",
  },
  {
    slug: "air-conditioning",
    title: "Air conditioning",
    eyebrow: "Comfort in motion",
    description: "Get help when the cabin is not cooling the way it should.",
    detail: "Tell the team whether the issue is cooling, airflow, noise or odour.",
    icon: "snow",
    number: "09",
  },
  {
    slug: "suspension-repair",
    title: "Suspension repair",
    eyebrow: "Control and comfort",
    description: "Discuss knocks, rough ride quality or changes in handling.",
    detail: "Share the symptoms and when they happen so the team can recommend an inspection.",
    icon: "settings",
    number: "10",
  },
];

export const featuredServices = services.slice(0, 4);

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
