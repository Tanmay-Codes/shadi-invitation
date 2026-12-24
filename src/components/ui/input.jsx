import * as React from 'react'
import { cn } from '@/lib/utils'
const Input = React.forwardRef(({ className, type, ...p }, ref) => (
  <input type={type} ref={ref} className={cn('flex h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', className)} {...p} />
))
const Textarea = React.forwardRef(({ className, ...p }, ref) => (
  <textarea ref={ref} className={cn('flex min-h-[90px] w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', className)} {...p} />
))
Input.displayName = 'Input'; Textarea.displayName = 'Textarea'
export { Input, Textarea }
