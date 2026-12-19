import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CORES } from '../../components/Blocos'
import { content } from '../../content'
import { Titulo } from '../Titulo'

const ease = [0.22, 1, 0.36, 1] as const
const TEMPO = 6 // segundos por item quando ninguém está interagindo
const itens = content.diferenciais

/** "Por que o Kids Care": os motivos das artes da escola, cada um com uma foto. */
export function Espaco() {
  const [ativo, setAtivo] = useState(0)
  const [pausa, setPausa] = useState(false)

  useEffect(() => {
    if (pausa) return
    const t = setTimeout(() => setAtivo((a) => (a + 1) % itens.length), TEMPO * 1000)
    return () => clearTimeout(t)
  }, [ativo, pausa])

  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-12 md:gap-y-6 md:px-10">
      <Titulo eyebrow="Por que o Kids Care" className="md:col-start-1">
        Uma infância feliz é o nosso <span className="text-brand">maior objetivo.</span>
      </Titulo>

      {/* foto: a nova sobe e cobre a anterior */}
      <div className="relative min-h-0 overflow-hidden rounded-card bg-ink-raised shadow-2xl md:col-start-2 md:row-span-2 md:row-start-1">
        {itens.map((p, i) => (
          // foto inteira (contain) sobre a mesma foto desfocada: nada é cortado, mesmo nas pequenas
          <motion.div
            key={p.image}
            aria-hidden={i === ativo ? undefined : true}
            className="absolute inset-0"
            style={{ zIndex: i === ativo ? 2 : 1 }}
            initial={false}
            animate={{ clipPath: i === ativo ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', scale: i === ativo ? 1 : 1.1 }}
            transition={{ duration: 0.9, ease }}
          >
            <img src={p.image} alt="" className="absolute inset-0 size-full scale-125 object-cover opacity-60 blur-2xl" />
            <img src={p.image} alt={i === ativo ? p.alt : ''} className="absolute inset-0 size-full object-contain drop-shadow-2xl" />
          </motion.div>
        ))}
        <div aria-hidden="true" className="absolute inset-0 z-[3] bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
        <AnimatePresence mode="wait">
          <motion.p
            key={ativo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className={`absolute bottom-4 left-4 z-[4] rounded-full px-3.5 py-1.5 text-xs font-extrabold ${ativo % 4 === 0 || ativo % 4 === 3 ? 'text-white' : 'text-ink'}`}
            style={{ background: CORES[ativo % 4] }}
          >
            {ativo + 1} de {itens.length}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* motivos, com barra de tempo no ativo */}
      <ul className="flex flex-col justify-end gap-1.5 md:col-start-1 md:row-start-2 md:justify-center md:gap-2" onPointerEnter={() => setPausa(true)} onPointerLeave={() => setPausa(false)}>
        {itens.map((p, i) => {
          const on = i === ativo
          return (
            <li key={p.title}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setAtivo(i)}
                className={`relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border px-3 py-2.5 text-left transition-colors md:gap-4 md:px-5 md:py-4 ${on ? 'glass border-brand/70' : 'border-white/10 hover:border-white/25'}`}
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-lg transition-transform md:size-9 ${i % 4 === 0 || i % 4 === 3 ? 'text-white' : 'text-ink'}`}
                  style={{ background: CORES[i % 4], transform: on ? 'rotate(-8deg) scale(1.08)' : undefined }}
                >
                  {on ? <Check className="size-4" strokeWidth={3} /> : <span className="text-xs font-black">{i + 1}</span>}
                </span>
                <span className={`text-sm font-extrabold md:text-lg ${on ? 'text-white' : 'text-white/75'}`}>{p.title}</span>
                {on && (
                  <motion.span
                    key={`${ativo}-${pausa}`}
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-brand"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: pausa ? 0 : 1 }}
                    transition={{ duration: pausa ? 0.2 : TEMPO, ease: 'linear' }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
