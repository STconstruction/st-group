import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Header, Footer } from './components/Layout'
import Home from './pages/Home'
import { Services, Projects, About, Careers, Contact } from './pages/Pages'
import { seo, company } from './data/data'
import './index.css'
function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = `${seo.pages[pathname] || seo.pages['/']} | ${company.name}`
    let link = document.querySelector('link[rel=canonical]')
    if (!link) { link = document.head.appendChild(document.createElement('link')); link.rel = 'canonical' }
    link.href = seo.url + pathname
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')))
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
  return <><Header /><main key={pathname}><Routes>
    {[Home, Services, Projects, About, Careers, Contact].map((P, i) => <Route key={i} path={['/','/services','/projects','/about','/careers','/contact'][i]} element={<P />} />)}
    <Route path="*" element={<Home />} />
  </Routes></main><Footer /></>
}
// Shows a placeholder until the real photo is added to its folder
document.addEventListener('error', e => {
  const el = e.target
  if (el.tagName === 'IMG' && /\/images\/(slider|services|projects|founder)\//.test(el.src)) el.src = '/images/placeholder.svg'
}, true)
createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
