import { motion } from 'motion/react'
import { MapPin, Navigation } from 'lucide-react'
import { Bloco, WhatsApp } from '../../components/Blocos'
import { content } from '../../content'
import { Titulo } from '../Titulo'

const ease = [0.22, 1, 0.36, 1] as const
const c = content.contato

export function Visite() {
  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-12 md:gap-y-6 md:px-10">
      <Titulo eyebrow="Visite">
        Venha conhecer <span className="text-brand">o espaço.</span>
      </Titulo>

      {/* mapa */}
      <motion.div
        className="relative min-h-0 overflow-hidden rounded-card border-4 border-white/90 bg-ink-raised shadow-2xl md:col-start-2 md:row-span-2 md:row-start-1"
        initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease }}
      >
        <iframe
          title={`Mapa: ${content.nome}, ${c.rua}, ${c.bairro}`}
          src={c.mapaEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      </motion.div>

      {/* endereço e contatos */}
      <div className="md:col-start-1 md:row-start-2 md:self-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease }}
          className="glass flex items-center gap-3 rounded-2xl p-2.5 md:gap-5 md:rounded-card md:p-4"
        >
          <span aria-hidden="true" className="relative grid size-16 shrink-0 place-items-center rounded-xl bg-brand-soft md:size-24 md:rounded-2xl">
            <MapPin className="size-7 text-brand-strong md:size-10" strokeWidth={2.5} />
            <Bloco cor="var(--color-sun)" className="absolute -top-1 -right-2 h-4 w-6 rotate-12 text-[6px] md:h-6 md:w-9" />
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-black tracking-[0.14em] text-brand uppercase">
              <MapPin className="size-3.5" strokeWidth={2.75} /> Endereço
            </p>
            <p className="mt-1 font-extrabold text-white md:text-xl">{c.rua}</p>
            <p className="text-sm text-white/70">
              {c.bairro} · CEP {c.cep}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="mt-3 flex flex-wrap gap-2 md:mt-6"
        >
          <a href={c.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-brand shine">
            <WhatsApp /> Agende uma visita
          </a>
          <a href={c.mapa} target="_blank" rel="noopener noreferrer" className="btn-glass">
            <Navigation className="size-4 text-brand" strokeWidth={2.25} /> Como chegar
          </a>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-3 hidden text-sm text-white/60 md:block"
        >
          WhatsApp {c.whatsapp} ·{' '}
          <a href={content.instagram} target="_blank" rel="noopener noreferrer" className="font-bold text-white/80 underline-offset-4 hover:underline">
            @espacoinfantil.kidscaree
          </a>
        </motion.p>
      </div>
    </div>
  )
}
