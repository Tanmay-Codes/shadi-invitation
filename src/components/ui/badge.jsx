import { cn } from '@/lib/utils'
export function Badge({ className, ...p }) {
  return <span className={cn('inline-flex items-center rounded-full border border-primary/50 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary', className)} {...p} />
}
