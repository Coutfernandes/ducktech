import './style.css'
import { initSphere } from './hero-sphere.js'

// Monta o link do WhatsApp de cada botão a partir do atributo data-wa.
const WHATSAPP = '5592991902330'
document.querySelectorAll('[data-wa]').forEach((link) => {
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(link.dataset.wa)}`
})

// Inicia a esfera do hero.
const sphereCanvas = document.getElementById('hero-sphere')
if (sphereCanvas) initSphere(sphereCanvas)