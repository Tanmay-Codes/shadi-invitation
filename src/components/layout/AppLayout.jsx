import { cn } from '@/lib/utils'

/**
 * App-level scroll shell. Wraps every screen so the invite scrolls as one
 * continuous document — each child screen owns a full viewport height.
 */
export default function AppLayout({ children, className }) {
  return (
    <div className={cn('app-layout', className)}>
      {children}
    </div>
  )
}
