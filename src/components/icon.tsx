import * as icons from 'lucide-react'
import type { LucideIcon as LucideIconType, LucideProps } from 'lucide-react'

interface IconProps extends LucideProps {
  name: string
}

function toPascalCase(value: string): string {
  return value
    .split('-')
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join('')
}

export function Icon({ name, ...props }: IconProps) {
  const componentName = toPascalCase(name)
  const registry = icons as unknown as Record<string, LucideIconType>
  const LucideIconComponent = registry[componentName] ?? icons.CircleDashed
  return <LucideIconComponent {...props} />
}
