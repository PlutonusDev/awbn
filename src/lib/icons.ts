import { ClipboardList, Dna, Handshake, Megaphone, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Service } from "./site";

export const serviceIcons: Record<Service["icon"], LucideIcon> = {
  dna: Dna,
  clipboard: ClipboardList,
  handshake: Handshake,
  megaphone: Megaphone,
  truck: Truck,
};
