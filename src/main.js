import './style.css'
import { initSphere } from './hero-sphere.js'
import { initMobileMenu } from './mobile-menu.js'
import { initReveal } from './reveal.js'

// Monta o link do WhatsApp de cada botão a partir do atributo data-wa.
const WHATSAPP = '5592991902330'
document.querySelectorAll('[data-wa]').forEach((link) => {
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(link.dataset.wa)}`
})

// Inicia a esfera do hero.
const sphereCanvas = document.getElementById('hero-sphere')
if (sphereCanvas) initSphere(sphereCanvas)

// Inicia o menu do celular.
const menuButton = document.getElementById('menu-toggle')
const mobileMenu = document.getElementById('mobile-menu')
if (menuButton && mobileMenu) initMobileMenu(menuButton, mobileMenu)

// Seções surgindo ao rolar (todas menos a primeira, o hero, que já aparece ao abrir).
initReveal(document.querySelectorAll('main > section:not(:first-of-type)'))
