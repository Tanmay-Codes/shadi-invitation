import * as React from 'react'
import { cn } from '@/lib/utils'
const Card = React.forwardRef(({ className, ...p }, ref) => <div ref={ref} className={cn('rounded-lg border bg-card text-card-foreground shadow-xl', className)} {...p} />)
const CardHeader = ({ className, ...p }) => <div className={cn('flex flex-col space-y-1.5 p-5', className)} {...p} />
const CardTitle = ({ className, ...p }) => <h3 className={cn('font-display text-2xl leading-tight', className)} {...p} />
const CardDescription = ({ className, ...p }) => <p className={cn('text-sm text-muted-foreground', className)} {...p} />
const CardContent = ({ className, ...p }) => <div className={cn('p-5 pt-0', className)} {...p} />
const CardFooter = ({ className, ...p }) => <div className={cn('flex flex-wrap items-center gap-2 p-5 pt-0', className)} {...p} />
Card.displayName = 'Card'
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
