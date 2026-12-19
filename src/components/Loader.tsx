import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

const ReadyCtx = createContext(true)
/** true quando a tela de carregamento já saiu (ou não existe). */
export const useReady = () => useContext(ReadyCtx)

type Props = {
  children: ReactNode
  /** imagens críticas do primeiro quadro, carregadas antes de liberar */
  assets?: string[]
  minDuration?: number
  maxDuration?: number
}

const ease = [0.76, 0, 0.24, 1] as const

export function LoaderProvider({ children, assets = [], minDuration = 1400, maxDuration = 6000 }: Props) {
  const [ready, setReady] = useState(false)
  const progress = useMotionValue(0)
  const pct = useTransform(progress, (v) => `${Math.round(v * 100)}`)
  const bar = useTransform(progress, (v) => v)
  const target = useRef(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    const start = performance.now()
    const tasks: Promise<unknown>[] = assets.map(
      (src) =>
        new Promise<void>((res) => {
          const img = new Image()
          img.onload = img.onerror = () => res()
          img.src = src
        }),
    )
    if (document.fonts?.ready) tasks.push(document.fonts.ready)
    if (document.readyState !== 'complete') tasks.push(new Promise((r) => window.addEventListener('load', r, { once: true })))

    const total = Math.max(tasks.length, 1)
    let done = 0
    const bump = () => {
      done++
      target.current = Math.min(done / total, 1)
      animate(progress, target.current * 0.92, { duration: 0.5, ease: 'easeOut' })
    }
    tasks.forEach((t) => t.then(bump))
    // avanço "falso" suave enquanto espera, para nunca parecer travado
    animate(progress, 0.35, { duration: 0.8, ease: 'easeOut' })

    let cancelled = false
    const finish = () => {
      if (cancelled) return
      cancelled = true
      animate(progress, 1, { duration: 0.35, ease: 'easeOut' })
      setTimeout(() => {
        document.body.style.overflow = ''
        setReady(true)
      }, 380)
    }
    const safety = setTimeout(finish, maxDuration)
    Promise.all(tasks).then(() => {
      const wait = Math.max(0, minDuration - (performance.now() - start))
      setTimeout(finish, wait)
    })
    return () => {
      cancelled = true
      clearTimeout(safety)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <ReadyCtx.Provider value={ready}>
      {children}
      <AnimatePresence>
        {!ready && (
          <motion.div
            key="loader"
            role="status"
            aria-live="polite"
            aria-label="Carregando a página"
            className="grain fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink text-white"
            exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 40px 40px)' }}
            initial={{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)' }}
            transition={{ duration: 0.9, ease }}
          >
            {/* brilho de fundo */}
            <div
              aria-hidden="true"
              className="absolute size-[60vmax] rounded-full opacity-40 blur-3xl"
              style={{ background: 'radial-gradient(circle in oklch, var(--color-brand), transparent 65%)' }}
            />

            <motion.div
              className="relative flex flex-col items-center"
              exit={{ y: -60, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              {/* logo montando como blocos de encaixe */}
              <div className="flex items-end gap-1.5" aria-hidden="true">
                {['var(--color-berry)', 'var(--color-sun)', 'var(--color-brand)', 'var(--color-sky)'].map((c, i) => (
                  <motion.span
                    key={c}
                    className="block size-6 rounded-md"
                    style={{ background: c, boxShadow: 'inset 0 -4px 0 oklch(0 0 0 / 0.18)' }}
                    initial={{ y: -80, opacity: 0, rotate: -20 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 + i * 0.12 }}
                  />
                ))}
              </div>
              <img src="assets/logo.webp" alt="" className="mt-5 size-20 rounded-2xl shadow-xl" width={150} height={150} />
              <p className="mt-10 flex items-baseline font-bold tabular-nums">
                <motion.span className="text-6xl tracking-tight md:text-7xl">{pct}</motion.span>
                <span className="ml-1 text-xl text-brand">%</span>
              </p>
              <div className="mt-4 h-[3px] w-48 overflow-hidden rounded-full bg-white/12">
                <motion.div className="h-full origin-left rounded-full bg-brand" style={{ scaleX: bar }} />
              </div>
              <p className="mt-4 text-xs font-semibold tracking-[0.3em] text-white/60 uppercase">Matrículas 2027</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ReadyCtx.Provider>
  )
}
