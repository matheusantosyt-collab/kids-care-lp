import { motion } from 'motion/react'
import { ChefHat, Medal, PartyPopper, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { CORES, WhatsApp } from '../../components/Blocos'
import { content } from '../../content'
import { Titulo } from '../Titulo'

const ease = [0.22, 1, 0.36, 1] as const

// fotos ilustrativas (Unsplash), cortadas em retrato, com o nome da turma por cima
const cartazes = [
  { src: 'assets/fotos/matricula-infantil.webp', pos: '40% 50%', rotulo: 'Educação Infantil e Hotelzinho', alt: 'Crianças brincando com brinquedos numa sala iluminada (foto ilustrativa)' },
  { src: 'assets/fotos/matricula-colonia.webp', pos: '50% 50%', rotulo: 'Colônia de Férias 2027', alt: 'Crianças brincando com um paraquedas colorido na grama (foto ilustrativa)' },
]

const colonia = [
  { icon: PartyPopper, t: 'Atividades recreativas' },
  { icon: Medal, t: 'Esportes' },
  { icon: ChefHat, t: 'Culinária' },
  { icon: Sparkles, t: 'E muito mais' },
]

/** Campanha 2027: duas fotos em leque (o escolhido vem para a frente) e o resumo ao lado. */
export function Matriculas() {
  const [frente, setFrente] = useState(0)

  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-12 md:gap-y-6 md:px-10">
      <Titulo eyebrow="Matrículas 2027">
        Garanta já a vaga <span className="text-brand">do seu filho!</span>
      </Titulo>

      {/* cartazes */}
      <div className="relative min-h-0 md:col-start-2 md:row-span-2 md:row-start-1">
        <div className="absolute inset-0 flex items-center justify-center">
          {cartazes.map((c, i) => {
            const on = i === frente
            const lado = i === 0 ? -1 : 1
            return (
              <motion.button
                key={c.src}
                type="button"
                aria-pressed={on}
                aria-label={`Ver foto: ${c.rotulo}`}
                onClick={() => setFrente(i)}
                className={`foto absolute h-[80%] max-h-full overflow-hidden rounded-[22px] bg-ink-raised shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] outline-none focus-visible:ring-4 focus-visible:ring-white md:rounded-card ${on ? 'ring-[3px] ring-brand ring-offset-[3px] ring-offset-ink' : ''}`}
                style={{ aspectRatio: '3 / 4', zIndex: on ? 2 : 1 }}
                initial={{ opacity: 0, y: 80, rotate: 0 }}
                animate={{ opacity: 1, y: on ? 0 : 14, x: `${lado * (on ? 20 : 34)}%`, rotate: lado * (on ? 3 : 8), scale: on ? 1 : 0.82 }}
                whileHover={on ? { scale: 1.02 } : { scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 170, damping: 20, delay: 0.1 + i * 0.08 }}
              >
                <img src={c.src} alt={c.alt} width={1400} height={933} className="size-full object-cover" style={{ objectPosition: c.pos }} draggable={false} />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <span className="absolute inset-x-3 bottom-3 z-[6] text-left md:inset-x-5 md:bottom-5">
                  <span className="text-[0.65rem] font-black tracking-[0.16em] text-sun uppercase md:text-xs">Matrículas abertas</span>
                  <span className="block text-base leading-tight font-black text-white md:text-2xl">{c.rotulo}</span>
                </span>
                {!on && <span aria-hidden="true" className="absolute inset-0 bg-ink/35" />}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* resumo */}
      <div className="md:col-start-1 md:row-start-2 md:self-center">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease }} className="text-[0.95rem] leading-relaxed md:text-lg">
          Educação Infantil e Hotelzinho. <span className="hidden sm:inline">No {content.curto}, seu filho aprende, brinca e cresce com muito carinho.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="glow-border mt-3 rounded-2xl p-3.5 md:mt-6 md:rounded-card md:p-6"
        >
          <p className="text-xs font-black tracking-[0.16em] text-sun uppercase">Colônia de Férias 2027</p>
          <p className="mt-1 hidden font-extrabold text-white md:block md:text-xl">Férias ainda mais divertidas no Kids Care!</p>
          <ul className="mt-2.5 grid grid-cols-2 gap-1.5 md:mt-4 md:gap-2">
            {colonia.map(({ icon: Icon, t }, i) => (
              <motion.li
                key={t}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.45 + i * 0.08 }}
                className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-2.5 py-2 text-[0.78rem] font-bold text-white md:text-sm"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-md text-ink md:size-7" style={{ background: CORES[i % 4] }}>
                  <Icon className="size-3.5 md:size-4" strokeWidth={2.5} />
                </span>
                {t}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.a
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease }}
          href={content.contato.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-brand shine mt-3 hidden md:mt-6 md:inline-flex"
        >
          <WhatsApp /> Quero garantir a vaga
        </motion.a>
      </div>
    </div>
  )
}
