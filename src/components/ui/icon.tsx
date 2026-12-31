import {
  Award,
  BadgeCheck,
  Building2,
  Car,
  Gem,
  Handshake,
  Headset,
  Layers,
  HeartPulse,
  House,
  LifeBuoy,
  Plane,
  Scale,
  ShieldPlus,
  Truck,
  UserRound,
  Users,
  Zap,
  type LucideProps,
} from "lucide-react"

/** İçerik dosyalarındaki ikon adlarını lucide ikonlarına eşler. */
const icons = {
  car: Car,
  house: House,
  "heart-pulse": HeartPulse,
  building: Building2,
  plane: Plane,
  truck: Truck,
  "shield-plus": ShieldPlus,
  gem: Gem,
  award: Award,
  scale: Scale,
  "life-buoy": LifeBuoy,
  zap: Zap,
  user: UserRound,
  "badge-check": BadgeCheck,
  users: Users,
  handshake: Handshake,
  headset: Headset,
  layers: Layers,
} as const

export type IconName = keyof typeof icons

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name]
  return <Cmp aria-hidden strokeWidth={1.75} {...props} />
}
