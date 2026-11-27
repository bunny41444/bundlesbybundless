import { site } from "./site";

export const deliveryOptions = [
  { id: "standard", label: "Standard tracked (3–5 working days)", cost: 4.95 },
  { id: "express", label: "Express next day", cost: 9.95 },
  { id: "collect", label: "Studio click & collect", cost: 0 },
];

export const deliveryCost = (id: string, subtotal: number) => {
  const opt = deliveryOptions.find((o) => o.id === id) ?? deliveryOptions[0];
  if (opt.id === "standard" && subtotal >= site.freeDeliveryThreshold) return 0;
  return opt.cost;
};
