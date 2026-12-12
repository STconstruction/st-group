import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, MessageCircle, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import { company as c, nav, services, social, ui } from '../data/data'
const icons = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube }
function Logo() {
  const [img, setImg] = useState(true)
  return <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-white">
    {img && <img src={c.logoImage} alt={`${c.name} logo`} onError={() => setImg(false)} className="h-11 w-auto" />}
    <span>{c.logo[0]} <span className="text-gold">{c.logo[1]}</span></span></Link>
}
export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return <header className="sticky top-0 z-40 bg-matte text-offwhite">
    <div className="wrap flex h-16 items-center justify-between"><Logo />
      <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-4 bg-matte p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:p-0`}>
        {nav.map(([l, to]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'text-gold' : 'hover:text-gold'}>{l}</NavLink>)}
        <Link to="/contact" className="btn gold !py-2">{ui.quote}</Link>
      </nav>
    </div></header>
}
export function Footer() {
  return <><footer className="bg-matte text-offwhite/80"><div className="stripe" />
    <div className="wrap grid gap-8 py-12 md:grid-cols-4">
      <div><Logo /><p className="mt-3 text-sm">{c.motto}</p>
        <div className="mt-4 flex gap-3">{Object.entries(social).filter(([, u]) => u).map(([k, u]) => { const I = icons[k]; return <a key={k} href={u} target="_blank" rel="noreferrer" aria-label={k} className="border border-gold p-2 text-gold hover:bg-gold hover:text-matte"><I size={18} /></a> })}</div></div>
      <div><h3 className="mb-3 text-white">{ui.links}</h3>{nav.map(([l, to]) => <Link className="block py-1 hover:text-gold" key={to} to={to}>{l}</Link>)}</div>
      <div><h3 className="mb-3 text-white">{ui.services}</h3>{services.map(s => <Link className="block py-1 hover:text-gold" key={s.title} to="/services">{s.title}</Link>)}</div>
      <address className="space-y-2 not-italic"><p>{c.address}</p><a className="block" href={`tel:${c.tel}`}>{c.phone}</a><a className="block break-all" href={`mailto:${c.email}`}>{c.email}</a><p>{ui.gst} {c.gst}</p></address>
    </div>
    <p className="wrap border-t border-white/10 py-4 pb-20 text-sm">© {new Date().getFullYear()} {c.name}. {ui.rights}</p></footer>
    <a href={c.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp chat" className="fixed bottom-5 right-5 z-50 rounded-full bg-[#25D366] p-4 text-white shadow-lg"><MessageCircle /></a></>
}
