// Menu do celular (botão ☰ na navbar).
// Abre/fecha o painel #mobile-menu e mantém o aria-expanded em dia,
// para que leitores de tela saibam se o menu está aberto.

export function initMobileMenu(button, menu) {
  // Desktop (lg = 1024px no Tailwind): o menu não existe, então fechamos se a tela crescer.
  const desktop = window.matchMedia('(min-width: 1024px)')

  function setOpen(open) {
    menu.hidden = !open
    button.setAttribute('aria-expanded', String(open))
    button.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
  }

  const isOpen = () => button.getAttribute('aria-expanded') === 'true'

  // Clique no ☰ / ✕ alterna.
  button.addEventListener('click', () => setOpen(!isOpen()))

  // Clicou num link do menu: fecha (a página rola até a seção).
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false)
  })

  // Tecla Esc fecha e devolve o foco ao botão (bom para quem usa teclado).
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false)
      button.focus()
    }
  })

  // Clique fora do header fecha.
  document.addEventListener('click', (event) => {
    if (isOpen() && !event.target.closest('header')) setOpen(false)
  })

  // Virou desktop com o menu aberto: fecha.
  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false)
  })
}
