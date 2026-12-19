import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

export const CORES = ['var(--color-berry)', 'var(--color-sun)', 'var(--color-brand)', 'var(--color-sky)'] as const

/** Bloco de montar (como os do logo): retângulo arredondado com pinos em cima. */
export function Bloco({ cor, pinos = 2, className = '', style }: { cor: string; pinos?: number; className?: string; style?: CSSProperties }) {
  return (
    <span aria-hidden="true" className={`relative block ${className}`} style={style}>
      <span className="absolute inset-x-[10%] -top-[18%] flex h-[22%] justify-around">
        {Array.from({ length: pinos }, (_, i) => (
          <span key={i} className="block h-full w-[26%] rounded-t-[30%]" style={{ background: cor, filter: 'brightness(1.08)' }} />
        ))}
      </span>
      <span className="block size-full rounded-[18%]" style={{ background: cor, boxShadow: 'inset 0 -0.35em 0 oklch(0 0 0 / 0.18), 0 1.2em 2em -1em oklch(0 0 0 / 0.45)' }} />
    </span>
  )
}

type Solto = { cor: string; pinos?: number; w: string; h: string; top: string; left: string; rot: number; delay: number }

/** Blocos soltos que flutuam (decoração de fundo). */
export function BlocosFlutuantes({ itens, className = '' }: { itens: Solto[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {itens.map((b, i) => (
        <motion.div
          key={i}
          className="absolute text-[10px] md:text-[14px]"
          style={{ top: b.top, left: b.left, width: b.w, height: b.h }}
          initial={{ opacity: 0, y: -40, rotate: b.rot - 25 }}
          animate={{ opacity: 1, y: [0, -10, 0], rotate: [b.rot, b.rot + 6, b.rot] }}
          transition={{
            opacity: { duration: 0.6, delay: b.delay },
            y: { duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: b.delay },
            rotate: { duration: 5 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: b.delay },
          }}
        >
          <Bloco cor={b.cor} pinos={b.pinos} className="size-full" />
        </motion.div>
      ))}
    </div>
  )
}

/** Ícone do WhatsApp (traço, como os ícones lucide). */
export function WhatsApp({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 8.6c0 3.3 2.9 6.4 6.3 6.4l1.2-1.4-2-1-1 1c-1.2-.5-2.3-1.6-2.8-2.8l1-1-1-2L9.3 8.6" />
    </svg>
  )
}
