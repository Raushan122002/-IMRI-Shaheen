import {
  Activity,
  Ambulance,
  Baby,
  BadgeCheck,
  Clock,
  HeartHandshake,
  HeartPulse,
  Stethoscope,
  Wallet,
} from 'lucide-react'

const map = {
  Activity,
  Ambulance,
  Baby,
  BadgeCheck,
  Clock,
  HeartHandshake,
  HeartPulse,
  Stethoscope,
  Wallet,
}

export default function Icon({ name, className }) {
  const Cmp = map[name] || HeartPulse
  return <Cmp className={className} />
}
