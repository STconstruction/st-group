import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { seo, company as c, social } from './src/data/data.js'

// Builds SEO tags, robots.txt and sitemap.xml from data.js
const seoPlugin = () => ({
  name: 'seo',
  transformIndexHtml(html) {
    const meta = (key, name, content) => ({ tag: 'meta', attrs: { [key]: name, content }, injectTo: 'head' })
    const business = {
      '@context': 'https://schema.org', '@type': 'GeneralContractor', name: c.name, url: seo.url,
      alternateName: ['S and T Construction', 'S&T Group', 'S and T Group'],
      telephone: c.tel, email: c.email, foundingDate: String(c.established), logo: seo.url + c.logoImage,
      address: { '@type': 'PostalAddress', streetAddress: 'Rahera, Sahar', addressLocality: 'Mathura', addressRegion: 'Uttar Pradesh', postalCode: '281502', addressCountry: 'IN' },
      sameAs: Object.values(social).filter(u => u && new URL(u).pathname !== '/'),
    }
    return {
      html: html.replace(/<title>.*<\/title>/, `<title>${seo.title.replace('&', '&amp;')}</title>`),
      tags: [
        meta('name', 'description', seo.description),
        meta('property', 'og:title', seo.title), meta('property', 'og:description', seo.description),
        meta('property', 'og:type', 'website'), meta('property', 'og:url', seo.url),
        meta('property', 'og:image', seo.url + c.logoImage),
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(business), injectTo: 'head' },
      ],
    }
  },
  generateBundle() {
    const urls = Object.keys(seo.pages).map(p => `<url><loc>${seo.url}${p}</loc></url>`).join('')
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>` })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${seo.url}/sitemap.xml\n` })
  },
})
export default defineConfig({ plugins: [react(), seoPlugin()] })