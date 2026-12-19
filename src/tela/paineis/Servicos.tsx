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
              {/* pinos do bloco: discretos, com brilho em cima */}
              <span aria-hidden="true" className="absolute inset-x-[14%] -top-2 flex h-2.5 justify-around md:-top-3 md:h-3.5">
                {[0, 1, 2].map((k) => (
                  <span
                    key={k}
                    className="block h-full w-[16%] rounded-t-md"
                    style={{ background: `linear-gradient(to bottom, color-mix(in oklch, ${cor} 70%, white), ${cor})` }}
                  />
                ))}
              </span>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setAtivo(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setAtivo(i)}
                className="group relative isolate block size-full overflow-hidden rounded-[18px] text-left text-white outline-none focus-visible:ring-4 focus-visible:ring-white md:rounded-[26px]"
                style={{
                  background: cor,
                  // base do bloco na cor + sombra macia; o escolhido ganha um contorno na cor
                  boxShadow: on
                    ? `0 0 0 3px oklch(0.2 0.05 262), 0 0 0 6px ${cor}, 0 30px 50px -24px color-mix(in oklch, ${cor} 70%, black)`
                    : '0 22px 40px -24px oklch(0 0 0 / 0.7)',
                  borderBottom: `6px solid color-mix(in oklch, ${cor} 78%, black)`,
                  transition: 'box-shadow 0.4s ease',
                }}
              >
                <img
                  src={it.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={`absolute inset-0 -z-10 size-full object-cover transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? 'scale-[1.06] brightness-100' : 'brightness-[0.9] group-hover:scale-[1.04] group-hover:brightness-100'}`}
                />
                {/* véu na cor do bloco, de baixo para cima, para o nome ler bem */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10"
                  style={{ background: `linear-gradient(to top, color-mix(in oklch, ${cor} 22%, oklch(0.16 0.04 262 / 0.92)) 0%, color-mix(in oklch, ${cor} 14%, oklch(0.16 0.04 262 / 0.4)) 26%, transparent 52%)` }}
                />
                {/* brilho fino na borda, como acabamento de vidro */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22),inset_0_1px_0_rgb(255_255_255/0.35)]" />

                {on && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                    className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-white text-ink shadow-lg md:top-3.5 md:right-3.5 md:size-8"
                  >
                    <Check className="size-3.5 md:size-5" strokeWidth={3} />
                  </motion.span>
                )}

                <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1.5 p-2 md:gap-2.5 md:p-4 xl:flex-row xl:items-center xl:p-5">
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-lg shadow-md transition-transform duration-500 md:size-9 md:rounded-xl ${tinta[i]} ${on ? '-rotate-6 scale-110' : 'group-hover:-rotate-6'}`}
                    style={{ background: cor }}
                  >
                    <Icon className="size-3.5 md:size-5" strokeWidth={2.5} />
                  </span>
                  <span className="text-xs leading-tight font-black [text-shadow:0_1px_12px_rgb(0_0_0/0.45)] md:text-base xl:text-xl">{it.nome}</span>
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
