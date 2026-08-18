import './style.css'

/* ── Ur — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The atelier', href: 'index.html' },
  { key: 'services', label: 'Services', href: 'services.html' },
  { key: 'atelier', label: 'Atelier', href: 'atelier.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/ur/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/ur/index.html" aria-label="Ur — home">
        <span class="brand-mark">U</span>
        <span class="brand-name">Ur<sup>Uppsala</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-brass" href="/ur/services.html">Services</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/ur/index.html" aria-label="Ur — home">
            <span class="brand-mark">U</span>
            <span class="brand-name">Ur<sup>Uppsala</sup></span>
          </a>
          <p class="footer-tag">Independent watchmaking at a single bench since 1948. Servicing, restoration and rare commissions — done by hand, kept on time.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The atelier</h4>
            <ul>
              <li><a href="/ur/index.html">Home</a></li>
              <li><a href="/ur/services.html">Services</a></li>
              <li><a href="/ur/atelier.html">The atelier</a></li>
              <li><a href="/ur/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/ur/contact.html">Svartbäcksgatan 21, Uppsala</a></li>
              <li><a href="mailto:erik@ururmakare.se">erik@ururmakare.se</a></li>
              <li><a href="tel:+4618120455">+46 18 12 04 55</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Remember</h4>
            <ul>
              <li><span style="color:rgba(239,234,224,0.6)">One watch at a time, always</span></li>
              <li><span style="color:rgba(239,234,224,0.6)">Service every five to seven years</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Ur urmakare. Time, well kept.</span>
        <span class="tick">The bench holds one watch at a time</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the letter is read at the bench.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Tack, ${name}. Your letter is on the bench — expect a reply within a week.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
