// Stuck cards report their stuck position, so work out where a card sits in the
// normal flow from its place in the stack. All stacked cards share one height.
export function scrollToCard(card, behavior) {
  const stack = card.parentElement
  const { position, top } = getComputedStyle(card)

  if (position !== 'sticky') {
    card.scrollIntoView({ behavior })
    return
  }
  const index = [...stack.children].indexOf(card)
  const step = card.offsetHeight + parseFloat(getComputedStyle(stack).rowGap)
  window.scrollTo({ top: window.scrollY + stack.getBoundingClientRect().top + index * step - parseFloat(top), behavior })
}
