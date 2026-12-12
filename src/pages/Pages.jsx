import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X, ZoomIn, ChevronDown, Copy } from 'lucide-react'
import { company as c, services, projects, filters, about, culture, jobs, coFounder, ui } from '../data/data'
import { Section, Banner, Profile, Form } from '../components/ui'
const Tabs = ({ items, value, set }) => <div className="mb-8 flex flex-wrap gap-2">{items.map(x => <button key={x} aria-pressed={x === value} onClick={() => set(x)} className={`border border-charcoal px-4 py-2 ${x === value ? 'bg-charcoal text-gold' : ''}`}>{x}</button>)}</div>

export function Services() {
  return <><Banner title={ui.services} text={c.tagline} /><Section><div className="space-y-10">{services.map((s, i) =>
    <article key={s.title} className="grid items-center bg-white md:grid-cols-2">
      <img src={s.image} alt={s.title} className={`aspect-video h-full w-full object-cover ${i % 2 ? 'md:order-2' : ''}`} />
      <div className="p-8"><h2 className="text-2xl">{s.title}</h2><p className="my-4 text-neutral-600">{s.text}</p><Link to="/contact" className="btn gold">{ui.enquire}</Link></div>
    </article>)}</div></Section></>
}
export function Projects() {
  const [tab, setTab] = useState(filters[0])
  const [zoom, setZoom] = useState(null)
  useEffect(() => { const k = e => e.key === 'Escape' && setZoom(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return <><Banner title={ui.projects} text={c.motto} /><section className="wrap py-16"><Tabs items={filters} value={tab} set={setTab} />
    <div className="grid gap-5 md:grid-cols-3">{projects.filter(p => tab === filters[0] || p.category === tab).map(p =>
      <article key={p.title} className="bg-white"><button onClick={() => setZoom(p)} className="relative block w-full" aria-label={`Zoom ${p.title}`}><img src={p.image} alt={p.title} className="aspect-[4/3] w-full object-cover" /><ZoomIn className="absolute right-3 top-3 text-gold" /></button>
        <div className="p-4"><h3>{p.title}</h3><p className="text-sm">{p.scope}</p><p className="text-sm text-neutral-500">{p.location}</p></div></article>)}</div></section>
    {zoom && <div role="dialog" aria-modal="true" onClick={() => setZoom(null)} className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-matte/95 p-5 text-white"><button autoFocus aria-label="Close" className="self-end"><X /></button><img src={zoom.image} alt={zoom.title} className="max-h-[75vh] w-full object-contain" /><p className="mt-3">{zoom.title}: {zoom.scope}</p></div>}</>
}
export function About() {
  const f = about.founder
  return <><Banner title={ui.about} text={about.who} /><div className="wrap pt-8"><Profile className="gold" /></div>
    <Section title={ui.founder}><div className="grid items-center gap-8 md:grid-cols-2"><img src={f.photo} alt={f.name} className="aspect-[4/3] w-full object-cover" /><figure><blockquote className="text-2xl md:text-3xl">“{f.quote}”</blockquote><figcaption className="mt-5"><b>{f.name}</b><br />{f.role}</figcaption></figure></div></Section>
    <Section title={coFounder.title}><div className="grid items-center gap-8 md:grid-cols-[280px_1fr]"><img src={coFounder.photo} alt={coFounder.name} className="aspect-[3/4] w-full object-cover" /><figure><blockquote className="text-2xl md:text-3xl">“{coFounder.quote}”</blockquote><figcaption className="mt-5"><b>{coFounder.name}</b><br />Co-Founder</figcaption>{coFounder.phone && <a href={`tel:${coFounder.tel}`} className="btn gold mt-5">{coFounder.phone}</a>}</figure></div></Section>
    <Section dark><div className="grid gap-5 text-charcoal md:grid-cols-2"><div className="card"><h2 className="text-2xl">{ui.vision}</h2><p className="mt-3">{about.vision}</p></div><div className="card"><h2 className="text-2xl">{ui.mission}</h2><ol className="mt-3 list-decimal space-y-2 pl-5">{about.mission.map(m => <li key={m}>{m}</li>)}</ol></div></div></Section></>
}
export function Careers() {
  const depts = [ui.all, ...new Set(jobs.map(j => j.dept))]
  const [dept, setDept] = useState(ui.all)
  const [role, setRole] = useState('')
  return <><Banner title={ui.culture} text={c.tagline} />
    <Section><div className="grid gap-5 md:grid-cols-3">{culture.map(([t, d]) => <div key={t} className="card"><h3 className="text-xl">{t}</h3><p className="mt-2">{d}</p></div>)}</div></Section>
    <section className="wrap pb-16"><h2 className="mb-5 text-3xl">{ui.jobs}</h2><Tabs items={depts} value={dept} set={setDept} />
      {jobs.filter(j => dept === ui.all || j.dept === dept).map(j => <details key={j.title} className="group mb-3 bg-white p-5"><summary className="flex cursor-pointer justify-between gap-3 font-bold">{j.title}<ChevronDown className="group-open:rotate-180" /></summary><p className="mt-3">{j.text}</p><p className="my-2 text-sm">{j.need}. {j.location}.</p><a href="#apply" onClick={() => setRole(j.title)} className="btn gold">{ui.apply}</a></details>)}</section>
    <div id="apply" className="scroll-mt-16"><Section dark title={ui.form}><Form type="apply" role={role} setRole={setRole} /></Section></div></>
}
export function Contact() {
  const [copied, setCopied] = useState('')
  const rows = [['', c.name], ['', c.address], ['', c.phone, `tel:${c.tel}`], ['', c.email, `mailto:${c.email}`, true], [ui.gst, c.gst, null, true]]
  return <><Banner title={ui.contact} text={c.tagline} />
    <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
      <div className="h-fit bg-charcoal p-6 text-offwhite"><h2 className="mb-4 text-2xl text-gold">{ui.details}</h2>{rows.map(([l, v, href, copy]) => <div key={v} className="border-b border-white/10 py-3"><p className="break-words">{l} {href ? <a href={href}>{v}</a> : v}</p>{copy && <button onClick={() => navigator.clipboard?.writeText(v).then(() => setCopied(v))} className="mt-1 flex items-center gap-1 text-sm text-gold"><Copy size={14} />{copied === v ? ui.copied : ui.copy}</button>}</div>)}</div>
      <div><h2 className="mb-4 text-2xl">{ui.inquiry}</h2><Form type="inquiry" /></div>
    </section>
    <iframe title={c.hq} src={c.map} loading="lazy" className="h-96 w-full border-0" /></>
}
