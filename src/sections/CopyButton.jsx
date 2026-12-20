import { useEffect, useState } from 'react'

const messages = { copied: 'Copied!', failed: 'Couldn’t copy' }

// Older browsers, and pages not served over HTTPS, have no clipboard API
function copyWithSelection(text) {
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.append(field)
  field.select()
  const copied = document.execCommand('copy')
  field.remove()
  if (!copied) throw new Error('Copy was refused')
}

export default function CopyButton({ text, label, className }) {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status === 'idle') return undefined
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(text)
      else copyWithSelection(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{messages[status] ?? label}</span>
    </button>
  )
}
