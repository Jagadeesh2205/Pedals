/*
 * PEDALS launch settings.
 * Replace the empty WhatsApp number with the business number before launch.
 * Use digits only, including the country code (example format: 91XXXXXXXXXX).
 */
window.PEDALS_CONFIG = {
  launchCity: "Tirupati",
  whatsappNumber: "",
  rateNote: "Indicative pilot rates · final details confirmed on WhatsApp.",
  periods: {
    hour: { label: "hour", option: "By the hour" },
    day: { label: "day", option: "For a day" },
    week: { label: "week", option: "For a week" },
    month: { label: "month", option: "For a month" }
  },
  bikes: [
    {
      id: "city-lite",
      name: "City Lite",
      category: "single-speed",
      categoryLabel: "Single speed",
      description: "An easy, steady ride for errands and shorter city hops.",
      color: "#f17858",
      rates: { hour: 49, day: 299, week: 1499, month: 5499 },
      tag: "Easy everyday"
    },
    {
      id: "city-shift",
      name: "City Shift",
      category: "geared",
      categoryLabel: "Geared",
      description: "A little extra range for longer routes and changing streets.",
      color: "#618b5d",
      rates: { hour: 69, day: 399, week: 1899, month: 6699 },
      tag: "Go a little further"
    },
    {
      id: "e-assist",
      name: "E-Assist",
      category: "electric",
      categoryLabel: "Electric",
      description: "A gentle boost for commutes, hills, and longer days out.",
      color: "#e0a334",
      rates: { hour: 99, day: 599, week: 2799, month: 9499 },
      tag: "A little extra zip"
    },
    {
      id: "easy-step",
      name: "Easy Step",
      category: "comfort",
      categoryLabel: "Step-through",
      description: "A comfortable, low-step frame that makes hopping on simple.",
      color: "#7992bd",
      rates: { hour: 59, day: 349, week: 1649, month: 5999 },
      tag: "Comfort first"
    }
  ]
};
