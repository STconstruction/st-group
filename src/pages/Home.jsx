import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { company as c, slides, clients, stats, services, pillars, ui } from '../data/data'
import { Section, Profile } from '../components/ui'
function ClientLogo({ src, name }) {
  const [ok, setOk] = useState(true)
  return ok ? <img src={src} alt={`${name} logo`} onError={() => setOk(false)} className="mb-4 h-16 w-full object-contain object-left" />
    : <div aria-hidden="true" className="mb-4 flex h-16 w-16 items-center justify-center bg-charcoal text-2xl font-extrabold text-gold">{name[0]}</div>
}
function Slider() {
  const [i, setI] = useState(0)
  const go = n => setI((n + slides.length) % slides.length)
  useEffect(() => { const t = setTimeout(() => go(i + 1), 6000); return () => clearTimeout(t) }, [i])
  const s = slides[i]
  return <div className="relative flex min-h-[78vh] items-center bg-matte text-white">
    <img key={s.image} src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-r from-matte via-matte/75 to-matte/20" />
    <div key={i} className="wrap rise relative w-full py-20">
      <h1 className="max-w-3xl text-4xl md:text-6xl">{s.title}</h1><p className="mt-5 max-w-xl text-lg">{s.text}</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link to="/services" className="btn gold">{ui.explore}</Link><Link to="/contact" className="btn line">{ui.tender}</Link><Profile /></div>
    </div>
    <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3">
      <button aria-label="Previous slide" onClick={() => go(i - 1)}><ChevronLeft /></button>
      {slides.map((_, n) => <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => go(n)} className={`h-2 ${n === i ? 'w-8 bg-gold' : 'w-2 bg-white/60'}`} />)}
      <button aria-label="Next slide" onClick={() => go(i + 1)}><ChevronRight /></button>
    </div></div>
}
export default function Home() {
  return <><Slider /><div className="stripe" />
    <Section title={ui.clients}><div className="marq overflow-hidden"><div className="track" style={{ animationDuration: `${clients.length * 12}s` }}>
      {[0, 1, 2, 3].flatMap(k => clients.map(({ name: n, text: d, logo }) => <article key={k + n} aria-hidden={k > 0} className="card mr-5 w-72"><ClientLogo src={logo} name={n} /><h3 className="text-lg">{n}</h3><p className="mt-2 text-sm text-neutral-600">{d}</p></article>))}
    </div></div></Section>
    <div className="bg-gold text-matte"><dl className="wrap grid grid-cols-2 gap-6 py-10 md:grid-cols-4">{stats.map(([v, l]) => <div key={l}><dt className="text-4xl font-extrabold">{v}</dt><dd className="font-medium">{l}</dd></div>)}</dl></div>
    <Section title={ui.services}><div className="grid gap-5 md:grid-cols-3">{services.map(s => <div key={s.title} className="card"><h3 className="text-xl">{s.title}</h3><p className="mt-2 text-neutral-600">{s.text}</p></div>)}</div><Link to="/services" className="btn gold mt-8">{ui.allServices}</Link></Section>
    <Section dark title={ui.why}><div className="grid gap-8 md:grid-cols-3">{pillars.map(([t, d], n) => <div key={t} className="border-t border-gold/50 pt-4"><span className="text-3xl font-extrabold text-gold">{String(n + 1).padStart(2, '0')}</span><h3 className="mt-2 text-xl">{t}</h3><p className="mt-2 text-offwhite/70">{d}</p></div>)}</div></Section>
  </>
}
