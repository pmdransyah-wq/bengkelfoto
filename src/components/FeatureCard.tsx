import { Link } from 'react-router-dom'
import {
  Camera,
  Heart,
  Users,
  Eraser,
  Maximize,
  Smile,
  ShoppingBag,
  Shirt,
  Sparkles,
  FileImage,
  Layout,
  Youtube,
  Clapperboard,
  Film,
  type LucideIcon,
} from 'lucide-react'
import type { Feature } from '../data/features'

const iconMap: Record<string, LucideIcon> = {
  Camera,
  Heart,
  Users,
  Eraser,
  Maximize,
  Smile,
  ShoppingBag,
  Shirt,
  Sparkles,
  FileImage,
  Layout,
  Youtube,
  Clapperboard,
  Film,
}

interface Props {
  feature: Feature
}

export default function FeatureCard({ feature }: Props) {
  const Icon = iconMap[feature.icon] || Camera

  return (
    <Link
      to={`/feature/${feature.slug}`}
      className="card group relative flex flex-col gap-3 hover:border-brand-200"
    >
      {feature.popular && (
        <span className="absolute right-3 top-3 rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-700">
          Populer
        </span>
      )}
      {feature.badge && (
        <span className="absolute right-3 top-3 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
          {feature.badge}
        </span>
      )}

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-100">
        <Icon className="h-5 w-5" />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 group-hover:text-brand-600">
          {feature.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-500">
          {feature.description}
        </p>
      </div>
    </Link>
  )
}
