// Faz cada seção surgir suavemente quando entra na tela.
// As classes são colocadas pelo JS: se o JS falhar, o conteúdo aparece normal.
export function initReveal(sections) {
  // Respeita quem pediu "menos movimento" no sistema.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  // IntersectionObserver é uma API do navegador que avisa quando um elemento
  // aparece na tela, sem precisar ficar escutando a rolagem.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('reveal-visible')
      observer.unobserve(entry.target) // anima só uma vez
    })
  }, { rootMargin: '0px 0px -10% 0px' }) // dispara um pouco depois de entrar na tela

  sections.forEach((section) => {
    section.classList.add('reveal')
    observer.observe(section)
  })
}
