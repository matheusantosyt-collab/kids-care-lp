import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { BlocosFlutuantes, CORES, WhatsApp } from '../../components/Blocos'
import { Counter } from '../../components/Counter'
import { content } from '../../content'

const ease = [0.22, 1, 0.36, 1] as const
const up = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.8, delay, ease },
})

const blocos = [
  { cor: CORES[0], w: '3.4em', h: '2.2em', top: '6%', left: '4%', rot: -12, delay: 0.5 },
  { cor: CORES[1], pinos: 3, w: '4.6em', h: '2.4em', top: '74%', left: '0%', rot: 8, delay: 0.7 },
  { cor: CORES[3], w: '3em', h: '3em', top: '14%', left: '84%', rot: 14, delay: 0.9 },
  { cor: CORES[2], pinos: 3, w: '4.2em', h: '2.2em', top: '80%', left: '80%', rot: -6, delay: 1.1 },
]

export function Inicio({ ir }: { ir: (id: string) => void }) {
  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:grid-rows-1 md:gap-8 md:px-10">
      {/* texto */}
      <div className="order-2 flex flex-col justify-center pb-2 md:order-1 md:pb-0">
        <motion.p {...up(0.05)} className="eyebrow">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          Matrículas abertas
        </motion.p>
        <h1 className="hero-title mt-3 md:mt-[2vh]">
          {['Educação infantil', 'na Iputinga'].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${i ? 'text-brand' : ''}`}
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p {...up(0.35)} className="mt-3 max-w-lg text-[0.95rem] leading-relaxed md:mt-[2vh] md:text-lg">
          No {content.nome}, as crianças aprendem e brincam em uma rotina que inclui atividades educativas e esportes.
          <span className="hidden md:tall:inline"> Venha conhecer o espaço e conversar com a equipe.</span>
        </motion.p>
        <motion.div {...up(0.45)} className="mt-4 flex flex-wrap items-center gap-2 md:mt-[3vh] md:gap-3">
          <a href={content.contato.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-brand group">
            <WhatsApp /> Agende uma visita
          </a>
          <button type="button" onClick={() => ir('servicos')} className="btn-glass group">
            Ver serviços
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
          </button>
        </motion.div>

        {/* ano da campanha + serviços */}
        <motion.div {...up(0.55)} className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4 md:mt-[4vh] md:gap-6 md:pt-[2.5vh]">
          <div className="shrink-0">
            <Counter to={2027} className="text-[clamp(1.6rem,4.6vh,3rem)] leading-none font-black text-white" />
            <p className="mt-1 text-[0.7rem] font-bold text-brand md:text-sm">matrículas</p>
          </div>
          <ul className="flex min-w-0 flex-wrap gap-1.5 border-l border-white/10 pl-4 md:gap-2 md:pl-6">
            {content.servicos.map((s, i) => (
              <motion.li
                key={s.nome}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.75 + i * 0.07 }}
                className="flex items-center gap-1.5 rounded-full border border-white/12 px-2.5 py-1 text-[0.72rem] font-bold text-white/85 md:text-sm"
              >
                <span aria-hidden="true" className="size-2 rounded-[3px]" style={{ background: CORES[i % 4] }} />
                {s.nome}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* fotos em cartões, com blocos de montar flutuando */}
      <div className="relative order-1 min-h-0 md:order-2">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[2%] text-center text-[clamp(3rem,min(15vh,7.5vw),10rem)] leading-none font-black whitespace-nowrap tracking-[-0.04em] text-white/[0.07] select-none"
        >
          {'KIDS CARE'.split('').map((ch, i) => (
            <motion.span key={i} className="inline-block whitespace-pre" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.05, ease }}>
              {ch}
            </motion.span>
          ))}
        </p>
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="aspect-square h-[80%] max-h-full rounded-full"
            style={{ background: 'radial-gradient(closest-side in oklch, oklch(0.78 0.21 142 / 0.45), oklch(0.66 0.15 245 / 0.22) 60%, transparent)' }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease }}
          />
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-[86%] max-h-full aspect-[4/5]">
            <motion.figure
              className="absolute top-0 left-[6%] h-[82%] foto overflow-hidden rounded-card bg-white/15 p-1.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.75)] ring-1 ring-white/25 backdrop-blur-md md:p-2"
              style={{ aspectRatio: '3 / 4' }}
              initial={{ opacity: 0, y: 60, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ duration: 1.1, delay: 0.2, ease }}
            >
              <img src="assets/fotos/hero-pintura.webp" alt="Menina sorrindo com o rosto pintado de tinta (foto ilustrativa)" className="size-full rounded-[22px] object-cover object-top" width={1000} height={1506} />
            </motion.figure>
            <motion.figure
              className="absolute right-0 bottom-0 w-[50%] foto overflow-hidden rounded-[22px] bg-white/15 p-1.5 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.8)] ring-1 ring-white/25 backdrop-blur-md"
              style={{ aspectRatio: '1 / 1' }}
              initial={{ opacity: 0, x: 40, rotate: 0 }}
              animate={{ opacity: 1, x: 0, rotate: 6 }}
              transition={{ duration: 1.1, delay: 0.45, ease }}
            >
              <img src="assets/fotos/hero-amigos.webp" alt="Três crianças rindo juntas (foto ilustrativa)" className="size-full rounded-[16px] object-cover" width={800} height={1199} />
            </motion.figure>
            {/* selo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.9 }}
              className="absolute bottom-[14%] left-0 hidden rounded-2xl bg-sun px-4 py-2.5 text-ink shadow-xl md:block"
            >
              <p className="text-[0.65rem] font-black tracking-[0.16em] uppercase">Iputinga · Recife</p>
              <p className="text-sm font-extrabold">Onde aprender também é brincar!</p>
            </motion.div>
          </div>
        </div>

        <BlocosFlutuantes itens={blocos} />
      </div>
    </div>
  )
}
