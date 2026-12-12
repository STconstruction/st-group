import { useState } from 'react'
import { Download } from 'lucide-react'
import { company as c, forms, formEndpoint, services, jobs, ui } from '../data/data'
export const Section = ({ title, dark, children }) => <section className={`py-16 ${dark ? 'bg-charcoal text-offwhite' : ''}`}><div className="wrap reveal">{title && <h2 className="mb-8 text-3xl md:text-4xl">{title}</h2>}{children}</div></section>
export const Banner = ({ title, text }) => <div className="bg-matte text-white"><div className="wrap rise py-14"><h1 className="text-4xl md:text-5xl">{title}</h1><p className="mt-3 max-w-2xl text-offwhite/80">{text}</p></div><div className="stripe" /></div>
export const Profile = ({ className = 'line' }) => <a href={c.profilePdf} download className={`btn ${className}`}><Download size={18} />{ui.profile}</a>
export function Form({ type, role, setRole }) {
  const f = forms[type]
  const [status, setStatus] = useState('')
  const options = { role: jobs.map(j => j.title), service: services.map(s => s.title) }
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget, data = new FormData(form)
    if (!formEndpoint) {
      const body = [...data].filter(([, v]) => typeof v === 'string').map(([k, v]) => `${k}: ${v}`).join('\n')
      location.href = `mailto:${c.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
      return setStatus(ui.mail)
    }
    try {
      const r = await fetch(formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!r.ok) throw 0
      form.reset(); setRole?.(''); setStatus(ui.sent)
    } catch { setStatus(ui.fail) }
  }
  return <form onSubmit={submit} className="card grid gap-4 text-charcoal md:grid-cols-2">
    {f.fields.map(([label, t = 'text']) => {
      const p = { name: label, required: true, className: 'field mt-1' }
      return <label key={label} className={`text-sm font-semibold ${t === 'textarea' ? 'md:col-span-2' : ''}`}>{label}
        {options[t] ? <select {...p} {...(t === 'role' ? { value: role, onChange: e => setRole(e.target.value) } : {})}><option value="">{ui.select}</option>{options[t].map(o => <option key={o}>{o}</option>)}</select>
          : t === 'textarea' ? <textarea {...p} rows="4" />
          : <input {...p} type={t} min={t === 'number' ? 0 : undefined} accept={t === 'file' ? '.pdf,.doc,.docx' : undefined} />}
      </label>
    })}
    <button className="btn gold md:col-span-2">{f.button}</button>
    <p role="status" className="font-semibold md:col-span-2">{status}</p>
  </form>
}
