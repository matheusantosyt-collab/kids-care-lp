import { AnimatePresence, motion } from 'motion/react'
import { Baby, BookOpen, Check, House, Shapes, Sun, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { WhatsApp } from '../../components/Blocos'
import { content } from '../../content'
import { Titulo } from '../Titulo'

const ease = [0.22, 1, 0.36, 1] as const
const icones: LucideIcon[] = [Baby, Shapes, House, BookOpen, Sun]
// cor do texto sobre cada bloco (o amarelo e o verde pedem texto escuro)
const cores = ['var(--color-berry)', 'var(--color-sun)', 'var(--color-brand)', 'var(--color-sky)', 'var(--color-tangerine)']
const tinta = ['text-white', 'text-ink', 'text-ink', 'text-white', 'text-ink']

/** Serviços como blocos de montar: o escolhido sobe, ganha ✓ e a ficha ao lado. */
export function Servicos() {
  const [ativo, setAtivo] = useState(1)
  const ss = content.servicos
  const s = ss[ativo]

  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-12 md:gap-y-6 md:px-10">
      <Titulo eyebrow="Serviços">
        Tudo o que a família precisa, <span className="text-brand">num só lugar.</span>
      </Titulo>

      <ul className="grid min-h-0 grid-cols-6 grid-rows-2 gap-2 pt-3 md:col-start-2 md:row-span-2 md:row-start-1 md:gap-4 md:pt-6" aria-label="Serviços">
        {ss.map((it, i) => {
          const on = i === ativo
          const Icon = icones[i]
          const cor = cores[i]
          return (
            <motion.li
              key={it.nome}
              // 3 em cima, 2 embaixo (centralizados)
              className={`relative min-h-0 ${i < 3 ? 'col-span-2' : 'col-span-3'}`}
              initial={{ opacity: 0, y: -60, rotate: i % 2 ? 6 : -6 }}
              animate={{ opacity: 1, y: on ? -8 : 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 15, delay: 0.05 + i * 0.08 }}
            >
              {/* pinos do bloco */}
              <span aria-hidden="true" className="absolute inset-x-[12%] -top-2.5 flex h-3 justify-around md:-top-4 md:h-5">
                {[0, 1, 2].map((k) => (
                  <span key={k} className="block h-full w-[18%] rounded-t-lg" style={{ background: cor, filter: 'brightness(1.08)' }} />
                ))}
              </span>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setAtivo(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setAtivo(i)}
                className={`group relative flex size-full flex-col gap-1.5 overflow-hidden rounded-[18px] p-1.5 pb-3 text-left outline-none transition-shadow focus-visible:ring-4 focus-visible:ring-white md:gap-3 md:rounded-card md:p-2.5 md:pb-5 ${tinta[i]} ${on ? 'ring-4 ring-white' : ''}`}
                style={{ background: cor, boxShadow: 'inset 0 -10px 0 oklch(0 0 0 / 0.16), 0 24px 40px -20px oklch(0 0 0 / 0.6)' }}
              >
                {/* foto do serviço, encaixada no bloco */}
                <span className="relative min-h-0 flex-1 overflow-hidden rounded-[13px] md:rounded-[18px]">
                  <img
                    src={it.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={`absolute inset-0 size-full object-cover transition-[transform,filter] duration-700 ${on ? 'scale-105' : 'saturate-[0.85] group-hover:scale-105'}`}
                  />
                  {on && (
                    <span aria-hidden="true" className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-white text-ink shadow-md md:top-3 md:right-3 md:size-8">
                      <Check className="size-3.5 md:size-5" strokeWidth={3} />
                    </span>
                  )}
                </span>
                <span className="flex flex-col items-start gap-1 px-1.5 md:px-3 xl:flex-row xl:items-center xl:gap-2.5">
                  <Icon className={`size-4 shrink-0 transition-transform duration-500 md:size-7 ${on ? '-rotate-6 scale-110' : 'group-hover:-rotate-6'}`} strokeWidth={2.5} />
                  <span className="text-xs leading-tight font-black md:text-base xl:text-xl">{it.nome}</span>
                </span>
              </button>
            </motion.li>
          )
        })}
      </ul>

      {/* ficha do serviço escolhido */}
      <div className="md:col-start-1 md:row-start-2 md:self-center" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.nome}
            className="glass rounded-2xl p-3.5 md:rounded-card md:p-7"
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease }}
          >
            <p className="text-xs font-bold text-brand tabular-nums">
              {ativo + 1} de {ss.length}
            </p>
            <h3 className="mt-1 text-lg font-black md:mt-2 md:text-3xl">{s.nome}</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/75 md:mt-3 md:text-base">{s.texto}</p>
            <a href={content.contato.whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-3 hidden items-center gap-2 text-sm font-bold text-brand hover:underline md:inline-flex md:mt-5">
              <WhatsApp /> Tirar dúvidas no WhatsApp
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
