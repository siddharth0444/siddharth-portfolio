// Page-wide motion. Everything here is extra: with reduced motion, or without JavaScript,
// the page is complete and still.

export const wantsMotion = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Runs once, the first time the element is on screen. Returns a clean-up function.
export function whenSeen(element, run, threshold = 0.5) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      run()
    },
    { threshold },
  )
  observer.observe(element)
  return () => observer.disconnect()
}

// What arrives how. The animations themselves are in motion.css.
const arrivals = {
  '.polaroid, .degree, .contact__card': 'drop',
  '.skills__item': 'brush',
  '.belief': 'write',
  '.projects__title .sticker': 'slap',
  '.project__metrics li': 'slap',
  '.project__visual': 'settle',
  '.more__list li, .cert': 'deal',
  '.job': 'slide',
}

export function revealOnScroll() {
  if (!wantsMotion()) return undefined

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.dataset.arrived = ''
        observer.unobserve(target)
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
  )

  for (const [selector, kind] of Object.entries(arrivals)) {
    for (const element of document.querySelectorAll(selector)) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue // already on screen, so leave it be
      const place = [...element.parentElement.children].indexOf(element)
      element.dataset.arrives = kind
      element.style.setProperty('--wait', `${(place % 8) * 70}ms`)
      observer.observe(element)
    }
  }
  return () => observer.disconnect()
}

// Changes the page with a circle that spreads out from an element
export function floodFrom(element, change) {
  if (!document.startViewTransition || !wantsMotion()) {
    change()
    return
  }
  const box = element.getBoundingClientRect()
  const root = document.documentElement
  root.style.setProperty('--flood-x', `${box.left + box.width / 2}px`)
  root.style.setProperty('--flood-y', `${box.top + box.height / 2}px`)
  document.startViewTransition(change)
}
