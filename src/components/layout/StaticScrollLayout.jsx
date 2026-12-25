import { cn } from '@/lib/utils'

/**
 * Full-viewport static screen — no inner scroller.
 * Background (and optional front overlay) stay fixed to the screen;
 * content is laid out once inside it.
 *
 * Use for Families / Moments / Footer-style one-shot screens.
 */
export default function StaticScrollLayout({
  id,
  className,
  background,
  backgroundAlt = '',
  front,
  children,
  as: Tag = 'section',
}) {
  return (
    <Tag id={id} className={cn('ssl', className)}>
      {background && (
        <img
          className="ssl__bg"
          src={background}
          alt={backgroundAlt}
          draggable={false}
          aria-hidden={backgroundAlt ? undefined : true}
        />
      )}
      {front && (
        <img
          className="ssl__front"
          src={front}
          alt=""
          draggable={false}
          aria-hidden="true"
        />
      )}
      <div className="ssl__content">{children}</div>
    </Tag>
  )
}
