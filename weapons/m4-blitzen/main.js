import start from './assets/m4.js'

document.documentElement.style.setProperty('--page', '#0a1613')
start({ still: matchMedia('(prefers-reduced-motion: reduce)').matches, solo: true })
