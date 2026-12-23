// Navbar que reage à rolagem: ganha fundo mais forte e sombra ao descer a página,
// e destaca no menu o link da seção que está na tela.
export function initNav(header) {
  // 1) Estado "rolou": o CSS usa o atributo data-scrolled para mudar o visual.
  const onScroll = () => header.toggleAttribute('data-scrolled', window.scrollY > 8)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true }) // passive = não trava a rolagem

  // 2) Link ativo: o IntersectionObserver avisa quando uma seção cruza a faixa do meio da tela.
  const links = document.querySelectorAll('.nav-link, .mobile-link')
  const sections = document.querySelectorAll('main > section[id]')
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      links.forEach((link) => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'true')
        else link.removeAttribute('aria-current')
      })
    })
  }, { rootMargin: '-40% 0px -55% 0px' }) // a "faixa" é uma linha fina no meio da tela
  sections.forEach((section) => observer.observe(section))
}
