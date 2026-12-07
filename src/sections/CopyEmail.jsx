import { useEffect, useState } from 'react'

const labels = { idle: 'Copy email', copied: 'Copied!', failed: 'Couldn’t copy' }

export default function CopyEmail({ email }) {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status === 'idle') return undefined
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <button type="button" className="button button--light contact__copy" onClick={copy}>
      <span aria-live="polite">{labels[status]}</span>
    </button>
  )
}
